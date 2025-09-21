import { Injectable, NotFoundException } from "@nestjs/common"
import { I18nService } from "nestjs-i18n"
import { FindUserService } from "src/users/services/findUser.service"
import { User } from "src/users/user.schema"
import { GetUserCoursesService } from "src/moodle/services/getUserCourses.service"

@Injectable()
export class GetMoodleUserCoursesService {
  constructor(
    private readonly findUserService: FindUserService,
    private readonly i18n: I18nService,
    private readonly getMoodleUserCoursesService: GetUserCoursesService
  ) {}

  async getUserCourses(userId: string): Promise<any[]> {
    const user: User | null = await this.findUserService.findOne({
      _id: userId,
    })
    if (!user) {
      throw new NotFoundException(this.i18n.t("users.USER_ID_NF"))
    }
    const userMoodleId: number = user.moodleId
    return this.getMoodleUserCoursesService.getUserCourses(userMoodleId)
  }
}
