import { Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Course, CourseDocument } from '../course.schema';
import { I18nService } from 'nestjs-i18n';

@Injectable()
export class FindCourseService {
  constructor(
    @InjectModel(Course.name) private readonly courseModel: Model<Course>,
    private readonly i18n: I18nService,
  ) {}

  async findOne(id: string): Promise<CourseDocument> {
    const course: CourseDocument | null = await this.courseModel
      .findById(id)
      .exec();

    if (!course) {
      throw new NotFoundException(this.i18n.t('courses.COURSE_NF'));
    }
    return course;
  }
}
