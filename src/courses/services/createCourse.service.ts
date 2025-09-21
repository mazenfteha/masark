import { Injectable } from "@nestjs/common"
import { Model } from "mongoose"
import { InjectModel } from "@nestjs/mongoose"
import { Course, CourseDocument } from "../course.schema"
import { CreateCourseDto } from "../dto/create-course.dto"

@Injectable()
export class CreateCourseService {
  constructor(
    @InjectModel(Course.name) private readonly CourseModel: Model<Course>
  ) {}

  async create(createCourseDTO: CreateCourseDto): Promise<CourseDocument> {
    const newCourse = new this.CourseModel(createCourseDTO)
    return await newCourse.save()
  }
}
