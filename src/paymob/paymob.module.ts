import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Payment, PaymentSchema } from './payment.schema';
import { PaymobController } from './paymob.controller';
import { CreatePaymobIntentionService } from './services/createPaymobIntention.service';
import { PaymobWebhookService } from './services/PaymobWebhook.service';
import { UsersModule } from 'src/users/users.module';
import { CoursesModule } from 'src/courses/courses.module';
import { MoodleModule } from 'src/moodle/moodle.module';
@Module({
  imports: [
    MongooseModule.forFeature([{ name: Payment.name, schema: PaymentSchema }]),
    UsersModule,
    CoursesModule,
    MoodleModule,
  ],
  controllers: [PaymobController],
  providers: [CreatePaymobIntentionService, PaymobWebhookService],
})
export class PaymobModule {}
