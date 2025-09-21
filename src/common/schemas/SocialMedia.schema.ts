import { Prop, Schema } from '@nestjs/mongoose';

@Schema()
export default class SocialMedia {
  @Prop({ required: false })
  facebook?: string;

  @Prop({ required: false })
  instagram?: string;

  @Prop({ required: false })
  linkedin?: string;

  @Prop({ required: false })
  twitter?: string;
}
