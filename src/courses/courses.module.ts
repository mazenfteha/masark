import { Module } from "@nestjs/common"
import { CoursesController } from "./courses.controller"
import { MongooseModule } from "@nestjs/mongoose"
import { Course, CourseSchema } from "./course.schema"
import { CreateCourseService } from "./services/createCourse.service"
import { DeleteCourseService } from "./services/deleteCourse.service"
import { FindCourseService } from "./services/findCourse.service"
import { ListCoursesService } from "./services/listCourses.service"
import { UpdateCourseService } from "./services/updateCourse.service"
import { GetUserCoursesContentService } from "./services/getUserCoursesContent.service"
import { MoodleModule } from "src/moodle/moodle.module"
import { UsersModule } from "src/users/users.module"
import { GetMoodleUserCoursesService } from "./services/getUsersCourses.service"
import { GetMongoCoursesService } from "./services/getMongoCourses.service"

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Course.name, schema: CourseSchema }]),
    MoodleModule,
    UsersModule,
  ],
  controllers: [CoursesController],
  providers: [
    CreateCourseService,
    DeleteCourseService,
    FindCourseService,
    ListCoursesService,
    UpdateCourseService,
    GetUserCoursesContentService,
    GetMoodleUserCoursesService,
    GetMongoCoursesService,
  ],
  exports: [FindCourseService],
})
export class CoursesModule {}
