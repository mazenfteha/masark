import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { AxiosResponse } from 'axios';
import moodleConfig from 'src/config/moodleConfig';

@Injectable()
export class ListMoodleCourses {
  private readonly moodleUrl = `${moodleConfig().url ?? 'https://moodle.masark.co'}/webservice/rest/server.php`;
  private readonly token = moodleConfig().wsTokens.getCourses;
  private readonly wsFunction = 'core_course_get_courses';
  private readonly format = 'json';

  constructor(private readonly httpService: HttpService) {}

  async getCourses(): Promise<any[]> {
    const params: any = {
      wstoken: this.token,
      wsfunction: this.wsFunction,
      moodlewsrestformat: this.format,
    };

    try {
      const response: AxiosResponse = await firstValueFrom(
        this.httpService.get(this.moodleUrl, { params }),
      );

      if (response.data.errorcode) {
        throw new Error(`Moodle API error: ${response.data.message}`);
      }

      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch courses: ${error.message}`);
    }
  }
}
