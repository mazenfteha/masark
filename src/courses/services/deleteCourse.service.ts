import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { I18nService } from 'nestjs-i18n';
import { Course, CourseDocument } from '../course.schema';

@Injectable()
export class DeleteCourseService {
  constructor(
    @InjectModel(Course.name)
    private readonly CourseModel: Model<CourseDocument>,
    private readonly i18n: I18nService,
  ) {}

  async delete(id: string): Promise<void> {
    const result = await this.CourseModel.findByIdAndDelete(id);
    if (!result) {
      throw new NotFoundException(this.i18n.t('courses.COURSE_NF'));
    }
  }
}
