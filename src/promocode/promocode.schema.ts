import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PromocodeDocument = Promocode & Document;

@Schema({ timestamps: true })
@Schema({ timestamps: true })
export class Promocode {
    @Prop({ required: true, unique: true })
    code: string;

    @Prop({ required: true, enum: ['percentage', 'fixed'] })
    discountType: 'percentage' | 'fixed';

    @Prop({ required: true })
    discountValue: number;

    @Prop()
    expiryDate: Date;

    @Prop({ default: 1 })
    usageLimit: number;

    @Prop({ default: 0 })
    usedCount: number;

    @Prop({ default: true })
    isActive: boolean;

    @Prop({ type: [String], default: [] })
    applicableToCourses: string[]; // Array of course IDs

    @Prop({ type: [String], default: [] })
    applicableToUsers: string[]; // Array of user IDs

}

export const PromocodeSchema = SchemaFactory.createForClass(Promocode);