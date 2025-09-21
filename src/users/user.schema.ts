import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import { IsNumber } from "class-validator"
import { HydratedDocument, Types } from "mongoose"

export type UserDocument = HydratedDocument<User>

@Schema()
export class User {
  @Prop({ required: true })
  firstName: string

  @Prop({ required: true })
  lastName: string

  @Prop({ required: true, unique: true })
  email: string

  @Prop({ type: String })
  password: string | null

  @Prop({ default: "user", enum: ["user", "admin"] })
  role: string

  @Prop({ default: false })
  confirmed: boolean

  @Prop()
  refreshToken: string

  @Prop({
    default:
      "https://static.vecteezy.com/system/resources/previews/001/840/618/large_2x/picture-profile-icon-male-icon-human-or-people-sign-and-symbol-free-vector.jpg",
  })
  profileImage: string

  @Prop({ required: false })
  providerId: string

  @Prop({ enum: ["google", "linkedin", "jwt"] })
  provider: string

  @Prop({ required: false })
  @IsNumber()
  moodleId: number

  @Prop({ required: true, type: Types.ObjectId, ref: "Course", default: [] })
  courses: Types.ObjectId[]

  @Prop({ required: true, default: true })
  havePassword: boolean
}

export const UserSchema = SchemaFactory.createForClass(User)
