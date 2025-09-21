import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import moodleConfig from 'src/config/moodleConfig';
import CreateMoodleUserDto from '../dto/CreateMoodleUser.dto';

@Injectable()
export class AddMoodleUserService {
  private readonly MOODLE_URL = `${moodleConfig().url ?? 'https://moodle.masark.co'}/webservice/rest/server.php`;
  private readonly TOKEN = moodleConfig().wsTokens.addUser;
  private readonly FUNCTION = 'core_user_create_users';

  constructor(private readonly httpService: HttpService) {
    if (!this.TOKEN) {
      throw new Error('Moodle web service token is not configured');
    }
  }

  async createMoodleUser(userData: CreateMoodleUserDto) {
    const params: Record<string, string> = {
      wstoken: this.TOKEN as string,
      wsfunction: this.FUNCTION,
      moodlewsrestformat: 'json',
    };

    // Create URLSearchParams using .append()
    const body = new URLSearchParams();

    const username = `${userData.firstname.toLocaleLowerCase()}${Date.now()}`; // Generating dynamic username
    body.append('users[0][username]', username);
    body.append('users[0][password]', userData.password);
    body.append('users[0][firstname]', userData.firstname);
    body.append('users[0][lastname]', userData.lastname);
    body.append('users[0][email]', userData.email.toLocaleLowerCase());
    body.append('users[0][auth]', 'manual');
    body.append('users[0][preferences][0][type]', 'auth_forcepasswordchange');
    body.append('users[0][preferences][0][value]', 'true');

    const url = `${this.MOODLE_URL}?${new URLSearchParams(params).toString()}`;

    try {
      const response = await firstValueFrom(
        this.httpService.post(url, body.toString(), {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }),
      );

      return response.data;
    } catch (error) {
      // Log error details and throw the appropriate error message
      console.error('Moodle API error:', error.response?.data ?? error.message);
      throw new Error(
        `Moodle API error: ${error.response?.data?.message ?? error.message}`,
      );
    }
  }
}
