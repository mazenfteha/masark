import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { AxiosResponse } from 'axios';
import moodleConfig from 'src/config/moodleConfig';
import CreateMoodleCourseEnrollmentDto from '../dto/CreateMoodleCourseEnrollment.dto';

@Injectable()
export class EnrollMoodleCourseService {
  private readonly MOODLE_URL = `${
    moodleConfig().url ?? 'https://moodle.masark.co'
  }/webservice/rest/server.php`;
  private readonly TOKEN = moodleConfig().wsTokens.enrollCourse;
  private readonly FUNCTION = 'enrol_manual_enrol_users';
  private readonly FORMAT = 'json';

  constructor(private readonly httpService: HttpService) {
    if (!this.TOKEN) {
      throw new Error(
        'Moodle web service token for enrollment is not configured',
      );
    }
  }

  async enrollCourse(
    enrollmentData: CreateMoodleCourseEnrollmentDto,
  ): Promise<any> {
    const params: Record<string, string> = {
      wstoken: this.TOKEN as string,
      wsfunction: this.FUNCTION,
      moodlewsrestformat: this.FORMAT,
    };

    // Create URLSearchParams for the POST body
    const body = new URLSearchParams();
    body.append('enrolments[0][userid]', enrollmentData.userId.toString());
    body.append('enrolments[0][courseid]', enrollmentData.courseId.toString());
    body.append('enrolments[0][roleid]', enrollmentData.roleId.toString());

    // Optional parameters
    if (enrollmentData.timestart) {
      body.append(
        'enrolments[0][timestart]',
        enrollmentData.timestart.toString(),
      );
    }
    if (enrollmentData.timeend) {
      body.append('enrolments[0][timeend]', enrollmentData.timeend.toString());
    }
    if (enrollmentData.suspend !== undefined) {
      body.append('enrolments[0][suspend]', enrollmentData.suspend.toString());
    }

    const url = `${this.MOODLE_URL}?${new URLSearchParams(params).toString()}`;

    try {
      const response: AxiosResponse = await firstValueFrom(
        this.httpService.post(url, body.toString(), {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }),
      );

      if (response.data?.errorcode) {
        throw new Error(`Moodle API error: ${response.data.message}`);
      }

      return response.data ?? { message: 'Enrollment successful' }; // Moodle returns null on success
    } catch (error) {
      console.error('Moodle API error:', error.response?.data ?? error.message);
      throw new Error(
        `Failed to enroll user: ${error.response?.data?.message ?? error.message}`,
      );
    }
  }
}
