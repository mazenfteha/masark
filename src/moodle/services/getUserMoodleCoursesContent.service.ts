// src/courses/user-course-content.service.ts
import { Injectable } from '@nestjs/common';
import { GetUserCoursesService } from './getUserCourses.service';
import { FetchCourseContentService } from './fetchCourseContent.service';

@Injectable()
export class GetUserMoodleCourseContentService {
  constructor(
    private readonly userCoursesService: GetUserCoursesService,
    private readonly courseContentService: FetchCourseContentService,
  ) {}

  async getUserCourseContent(userId: number): Promise<any[]> {
    try {
      // Step 1: Get enrolled courses
      const enrolledCourses =
        await this.userCoursesService.getUserCourses(userId);

      // Step 2: Fetch content for each enrolled course
      const courseContentPromises = enrolledCourses.map((course) =>
        this.courseContentService.getCourseContent(course.id),
      );
      const courseContents = await Promise.all(courseContentPromises);

      // Combine course info with content
      return enrolledCourses.map((course, index) => ({
        courseId: course.id,
        courseName: course.fullname,
        content: courseContents[index],
      }));
    } catch (error) {
      throw new Error(`Failed to fetch user course content: ${error.message}`);
    }
  }
}
