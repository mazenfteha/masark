import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import ModuleStructure from 'src/common/schemas/ModuleStructure.schema';
import MultilingualText from 'src/common/schemas/MultilingualText.schema';

export type CourseDocument = HydratedDocument<Course>;

@Schema()
export class Course {
  @Prop({ required: false, default: true })
  isAvailable: boolean;

  @Prop({ required: true })
  moodleId: number;

  @Prop({ required: true, type: MultilingualText })
  description: MultilingualText;

  @Prop({ required: true, type: MultilingualText })
  duration: MultilingualText;

  @Prop({ required: true, type: MultilingualText })
  title: MultilingualText;

  @Prop({ required: true, type: [ModuleStructure] })
  program_structure: ModuleStructure[];

  @Prop({ required: true, type: [MultilingualText] })
  benefits: MultilingualText[];

  @Prop({ required: true, type: Types.ObjectId, ref: 'Trainer' })
  trainer: Types.ObjectId;

  @Prop({ required: false })
  introVideo?: string;

  @Prop({ required: true })
  price: number;

  @Prop({ required: true })
  image: string;

  @Prop({ required: true, enum: ['Beginner', 'Advanced', 'Business'] })
  level: string;

  @Prop({ required: true })
  category: string;

  @Prop({ required: true })
  startDate: string;
}

export const CourseSchema = SchemaFactory.createForClass(Course);
