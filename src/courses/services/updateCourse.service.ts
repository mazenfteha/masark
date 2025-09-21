import { Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Course } from '../course.schema';
import { I18nService } from 'nestjs-i18n';

@Injectable()
export class UpdateCourseService {
  constructor(
    @InjectModel(Course.name) private readonly courseModel: Model<Course>,
    private readonly i18n: I18nService,
  ) {}
  async update(id: string, updateCourseDto: Partial<Course>): Promise<Course> {
    const updatedCourse = await this.courseModel
      .findByIdAndUpdate(
        id,
        { $set: updateCourseDto },
        { new: true, runValidators: true },
      )
      .exec();
    if (!updatedCourse) {
      throw new NotFoundException(this.i18n.t('courses.COURSE_ID_NF'));
    }
    return updatedCourse;
  }
}
