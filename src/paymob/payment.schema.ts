import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type PaymentDocument = HydratedDocument<Payment>;

@Schema({ timestamps: true })
export class Payment {
  @Prop({ required: true })
  userId: Types.ObjectId;

  @Prop({ required: true })
  courseId: Types.ObjectId;

  @Prop({ required: true })
  amount: number;

  @Prop({ required: true })
  currency: string;

  @Prop({ unique: true })
  paymobOrderId: string;

  @Prop()
  paymobTransactionId: string;

  @Prop({
    enum: ['pending', 'completed', 'failed', 'cancelled'],
    default: 'pending',
  })
  status: string;

  @Prop()
  paymentMethod: string;

  @Prop({ type: Object })
  metadata: any;
}

export const PaymentSchema = SchemaFactory.createForClass(Payment);
