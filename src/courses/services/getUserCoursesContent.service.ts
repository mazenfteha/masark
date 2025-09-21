import { Injectable, NotFoundException } from '@nestjs/common';
import { I18nService } from 'nestjs-i18n';
import { FindUserService } from 'src/users/services/findUser.service';
import { User } from 'src/users/user.schema';
import { GetUserMoodleCourseContentService } from 'src/moodle/services/getUserMoodleCoursesContent.service';

@Injectable()
export class GetUserCoursesContentService {
  constructor(
    private readonly findUserService: FindUserService,
    private readonly i18n: I18nService,
    private readonly getMoodleUserCoursesService: GetUserMoodleCourseContentService,
  ) {}

  async getUserCoursesContent(userId: string): Promise<any[]> {
    const user: User | null = await this.findUserService.findOne({
      _id: userId,
    });
    if (!user) {
      throw new NotFoundException(this.i18n.t('users.USER_ID_NF'));
    }
    const userMoodleId: number = user.moodleId;
    return this.getMoodleUserCoursesService.getUserCourseContent(userMoodleId);
  }
}
