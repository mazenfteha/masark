import { Module } from "@nestjs/common"
import { AddMoodleUserService } from "./services/addMoodleUser.service"
import { HttpModule } from "@nestjs/axios"
import { MoodleController } from "./moodle.controller"
import { ListMoodleCourses } from "./services/listMoodleCourses.service"
import { GetMoodleCourse } from "./services/getMoodleCourse.service"
import { EnrollMoodleCourseService } from "./services/enrollMoodleCourse.service"
import { FetchCourseContentService } from "./services/fetchCourseContent.service"
import { GetUserMoodleCourseContentService } from "./services/getUserMoodleCoursesContent.service"
import { GetUserCoursesService } from "./services/getUserCourses.service"

@Module({
  imports: [HttpModule],
  controllers: [MoodleController],
  providers: [
    AddMoodleUserService,
    ListMoodleCourses,
    GetMoodleCourse,
    EnrollMoodleCourseService,
    FetchCourseContentService,
    GetUserMoodleCourseContentService,
    GetUserCoursesService,
  ],
  exports: [
    AddMoodleUserService,
    EnrollMoodleCourseService,
    GetUserMoodleCourseContentService,
    FetchCourseContentService,
    GetUserCoursesService,
  ],
})
export class MoodleModule {}
