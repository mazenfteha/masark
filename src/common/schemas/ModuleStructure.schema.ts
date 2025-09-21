import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import MultilingualText from 'src/common/schemas/MultilingualText.schema';

@Schema()
export default class ModuleStructure {
  @Prop({ required: true, type: MultilingualText })
  module: MultilingualText;

  @Prop({ required: true, type: [MultilingualText] })
  topics: MultilingualText[];
}
