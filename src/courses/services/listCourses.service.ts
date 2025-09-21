import { Injectable, NotFoundException } from "@nestjs/common"
import { Model } from "mongoose"
import { InjectModel } from "@nestjs/mongoose"
import { Course } from "../course.schema"
import { I18nService } from "nestjs-i18n"

@Injectable()
export class ListCoursesService {
  constructor(
    @InjectModel(Course.name) private readonly courseModel: Model<Course>,
    private readonly i18n: I18nService
  ) {}

  async findAll(): Promise<Course[]> {
    const courses: Course[] = await this.courseModel.find()
    if (courses.length === 0)
      throw new NotFoundException(this.i18n.t("courses.NO_COURSES"))
    return courses
  }
}
