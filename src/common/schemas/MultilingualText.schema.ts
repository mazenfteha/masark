import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

// Multilingual text schema for fields like description, title, etc.
@Schema()
export default class MultilingualText {
  @Prop({ required: true })
  en: string;

  @Prop({ required: true })
  ar: string;
}

export const MultilingualTextSchema =
  SchemaFactory.createForClass(MultilingualText);
