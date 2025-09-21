import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { EnrollMoodleCourseService } from 'src/moodle/services/enrollMoodleCourse.service';
import WebhookRequestBody from '../interfaces/webhookRequestBody';
import CreateMoodleCourseEnrollmentDto from 'src/moodle/dto/CreateMoodleCourseEnrollment.dto';
import { FindUserService } from 'src/users/services/findUser.service';
import { FindCourseService } from 'src/courses/services/findCourse.service';
import { Payment } from '../payment.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UserDocument } from 'src/users/user.schema';
import { UpdateUserService } from 'src/users/services/updateUser.service';

@Injectable()
export class PaymobWebhookService {
  private readonly logger = new Logger(PaymobWebhookService.name);

  constructor(
    private readonly enrollMoodleCourseService: EnrollMoodleCourseService,
    private readonly findUserService: FindUserService,
    private readonly findCourseService: FindCourseService,
    private readonly updateUserService: UpdateUserService,
    @InjectModel(Payment.name) private readonly paymentModel: Model<Payment>,
  ) {}

  async handleWebhook(
    webhookData: WebhookRequestBody,
  ): Promise<{ message: string }> {
    try {
      if (webhookData.type !== 'TRANSACTION' || !webhookData.obj) {
        throw new Error(
          'Invalid webhook payload: Missing TRANSACTION type or obj',
        );
      }

      const transaction = webhookData.obj;

      if (
        !transaction.success ||
        transaction.order?.payment_status !== 'PAID' ||
        transaction.error_occured
      ) {
        throw new Error('Transaction was not successful or not paid');
      }

      // make the payment status 'completed'
      const payment = await this.paymentModel.findOne({
        'metadata.specialReference': transaction.order.merchant_order_id,
      });
      if (!payment) {
        throw new NotFoundException(
          `Payment with specialReference ${transaction.order.merchant_order_id} not found`,
        );
      }
      payment.status = 'completed';
      await payment.save();

      // add user to Moodle course
      const mongoUserId = transaction.payment_key_claims.extra.user_id;
      const mongoCourseId = transaction.payment_key_claims.extra.course_id;

      const user: UserDocument | null = await this.findUserService.findOne({
        _id: mongoUserId,
      });
      if (!user) {
        throw new NotFoundException(`User with ID ${mongoUserId} not found`);
      }

      const course = await this.findCourseService.findOne(mongoCourseId);
      if (!course) {
        throw new NotFoundException(
          `Course with ID ${mongoCourseId} not found`,
        );
      }

      // add course to user in mongo
      user.courses.push(course._id);
      this.updateUserService.update(user._id.toString(), {
        courses: user.courses,
      });
      console.log(user.courses);
      console.log(course._id);
      await user.save();
      console.log(user.courses);
      console.log(user);

      const enrollmentData: CreateMoodleCourseEnrollmentDto = {
        userId: user.moodleId,
        courseId: course.moodleId,
        roleId: 5,
        suspend: 0,
      };

      await this.enrollMoodleCourseService.enrollCourse(enrollmentData);

      this.logger.log(
        `Successfully enrolled user ${mongoUserId} in course ${mongoCourseId} after payment ${transaction.id}`,
      );

      return { message: 'Webhook processed successfully, user enrolled' };
    } catch (error) {
      this.logger.error(`Webhook processing failed: ${error.message}`);
      throw new Error(`Failed to process webhook: ${error.message}`);
    }
  }
}
