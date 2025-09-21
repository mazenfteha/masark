import {
  Controller,
  Get,
  Query,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { ListMoodleCourses } from './services/listMoodleCourses.service';
import { GetMoodleCourse } from './services/getMoodleCourse.service';

@Controller('moodle-courses')
export class MoodleController {
  constructor(
    private readonly listMoodleCourses: ListMoodleCourses,
    private readonly getMoodleCourse: GetMoodleCourse,
  ) {}

  @Get()
  async getCourse(
    @Query('field') field?: string,
    @Query('value') value?: string,
  ) {
    try {
      const courses = await this.getMoodleCourse.getCoursesByField(
        field,
        value,
      );
      return { status: 'success', data: courses };
    } catch (error) {
      throw new HttpException(
        error.message ?? 'Failed to fetch courses from Moodle',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get()
  async listCourses() {
    try {
      const courses = await this.listMoodleCourses.getCourses();
      return { status: 'success', data: courses };
    } catch (error) {
      throw new HttpException(
        error.message ?? 'Failed to fetch courses from Moodle',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
