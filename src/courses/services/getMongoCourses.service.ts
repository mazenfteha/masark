import { Injectable, NotFoundException } from "@nestjs/common"
import { Model } from "mongoose"
import { InjectModel } from "@nestjs/mongoose"
import { Course, CourseDocument } from "../course.schema"
import { I18nService } from "nestjs-i18n"
import { User, UserDocument } from "src/users/user.schema"

@Injectable()
export class GetMongoCoursesService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
    @InjectModel(Course.name) private readonly courseModel: Model<Course>,
    private readonly i18n: I18nService
  ) {}

  async getCourses(userId: string): Promise<CourseDocument[]> {
    const user: UserDocument | null = await this.userModel
      .findById(userId)
      .exec()

    if (!user) {
      throw new NotFoundException(this.i18n.t("users.USER_ID_NF"))
    }
    return this.courseModel.find({ _id: { $in: user.courses } }).exec()
  }
}
