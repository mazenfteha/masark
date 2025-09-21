import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import MultilingualText from 'src/common/schemas/MultilingualText.schema';
import SocialMedia from 'src/common/schemas/SocialMedia.schema';

export type TrainerDocument = HydratedDocument<Trainer>;

@Schema()
export class Trainer {
  @Prop({ required: true, type: MultilingualText })
  description: MultilingualText;

  @Prop({ required: true, type: MultilingualText })
  name: MultilingualText;

  @Prop({ required: false })
  profileImage?: string;

  @Prop({ type: SocialMedia, required: false })
  socialMedia?: SocialMedia;

  @Prop({ required: true, type: MultilingualText })
  title: MultilingualText;
}

export const TrainerSchema = SchemaFactory.createForClass(Trainer);
