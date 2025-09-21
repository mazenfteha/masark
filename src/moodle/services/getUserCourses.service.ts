// src/courses/user-courses.service.ts
import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { AxiosResponse } from 'axios';
import moodleConfig from 'src/config/moodleConfig';

@Injectable()
export class GetUserCoursesService {
  private readonly MOODLE_URL = `${
    moodleConfig().url ?? 'https://moodle.masark.co'
  }/webservice/rest/server.php`;
  private readonly TOKEN = moodleConfig().wsTokens.getUserCourses;
  private readonly FUNCTION = 'core_enrol_get_users_courses';
  private readonly FORMAT = 'json';

  constructor(private readonly httpService: HttpService) {
    if (!this.TOKEN) {
      throw new Error(
        'Moodle web service token for user courses is not configured',
      );
    }
  }

  async getUserCourses(userId: number): Promise<any[]> {
    const params: Record<string, string> = {
      wstoken: this.TOKEN as string,
      wsfunction: this.FUNCTION,
      moodlewsrestformat: this.FORMAT,
      userid: userId.toString(),
    };

    try {
      const response: AxiosResponse = await firstValueFrom(
        this.httpService.get(this.MOODLE_URL, { params }),
      );

      if (response?.data?.errorcode) {
        throw new Error(`Moodle API error: ${response.data.message}`);
      }

      return response.data;
    } catch (error) {
      console.error('Moodle API error:', error.response?.data ?? error.message);
      throw new Error(
        `Failed to fetch user courses: ${error.response?.data?.message ?? error.message}`,
      );
    }
  }
}
