import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { AxiosResponse } from 'axios';
import moodleConfig from 'src/config/moodleConfig';

@Injectable()
export class FetchCourseContentService {
  private readonly MOODLE_URL = `${
    moodleConfig().url ?? 'https://moodle.masark.co'
  }/webservice/rest/server.php`;
  private readonly TOKEN = moodleConfig().wsTokens.fetchCourseContent; // Token for course content
  private readonly FUNCTION = 'core_course_get_contents';
  private readonly FORMAT = 'json';

  constructor(private readonly httpService: HttpService) {
    if (!this.TOKEN) {
      throw new Error(
        'Moodle web service token for course content is not configured',
      );
    }
  }

  async getCourseContent(courseId: number): Promise<any[]> {
    const params: Record<string, string> = {
      wstoken: this.TOKEN as string,
      wsfunction: this.FUNCTION,
      moodlewsrestformat: this.FORMAT,
      courseid: courseId.toString(),
    };

    try {
      const response: AxiosResponse = await firstValueFrom(
        this.httpService.get(this.MOODLE_URL, { params }),
      );

      if (response.data?.errorcode) {
        throw new Error(`Moodle API error: ${response.data.message}`);
      }

      return response.data; // Array of sections with modules
    } catch (error) {
      console.error('Moodle API error:', error.response?.data ?? error.message);
      throw new Error(
        `Failed to fetch course content: ${error.response?.data?.message ?? error.message}`,
      );
    }
  }
}
