import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
} from "@nestjs/common"
import { CreateCourseDto } from "./dto/create-course.dto"
import { UpdateCourseDto } from "./dto/update-course.dto"
import { CreateCourseService } from "./services/createCourse.service"
import { DeleteCourseService } from "./services/deleteCourse.service"
import { FindCourseService } from "./services/findCourse.service"
import { ListCoursesService } from "./services/listCourses.service"
import { UpdateCourseService } from "./services/updateCourse.service"
import { AccessTokenGuard } from "src/auth/guards/accessToken.guard"
import { Roles } from "src/common/decorators/roles.decorator"
import { RolesGuard } from "src/common/guards/roles.guard"
import { GetUserCoursesContentService } from "./services/getUserCoursesContent.service"
import AuthRequest from "src/auth/types/authRequest"
import { GetMoodleUserCoursesService } from "./services/getUsersCourses.service"
import { GetMongoCoursesService } from "./services/getMongoCourses.service"

@Controller("courses")
export class CoursesController {
  constructor(
    private readonly createCourse: CreateCourseService,
    private readonly deleteCourse: DeleteCourseService,
    private readonly findCourse: FindCourseService,
    private readonly listCourse: ListCoursesService,
    private readonly updateCourse: UpdateCourseService,
    private readonly _getUserCoursesContent: GetUserCoursesContentService,
    private readonly _getUserCourses: GetMoodleUserCoursesService,
    private readonly _getMongoUserCourses: GetMongoCoursesService
  ) {}

  @Roles(["admin"])
  @UseGuards(AccessTokenGuard, RolesGuard)
  @Post()
  async create(@Body() createCourseDto: CreateCourseDto) {
    return await this.createCourse.create(createCourseDto)
  }

  @UseGuards(AccessTokenGuard)
  @Get("moodle/mine")
  async getMoodleUserCourses(@Req() req: AuthRequest) {
    return await this._getUserCourses.getUserCourses(req.user.id)
  }

  @UseGuards(AccessTokenGuard)
  @Get("mine")
  async getMongoUserCourses(@Req() req: AuthRequest) {
    return await this._getMongoUserCourses.getCourses(req.user.id)
  }

  @UseGuards(AccessTokenGuard)
  @Get("content")
  async getUserCoursesContent(@Req() req: AuthRequest) {
    return await this._getUserCoursesContent.getUserCoursesContent(req.user.id)
  }

  @Get()
  async findAll() {
    return await this.listCourse.findAll()
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    return await this.findCourse.findOne(id)
  }

  @Roles(["admin"])
  @UseGuards(AccessTokenGuard, RolesGuard)
  @Patch(":id")
  async update(
    @Param("id") id: string,
    @Body() updateCourseDto: UpdateCourseDto
  ) {
    return await this.updateCourse.update(id, updateCourseDto)
  }

  @Roles(["admin"])
  @UseGuards(AccessTokenGuard, RolesGuard)
  @Delete(":id")
  async remove(@Param("id") id: string) {
    return await this.deleteCourse.delete(id)
  }
}
