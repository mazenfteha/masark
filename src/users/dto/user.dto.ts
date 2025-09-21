import { Expose } from "class-transformer"
import mongoose from "mongoose"

export class UserDto {
  @Expose()
  firstName: string

  @Expose()
  lastName: string

  @Expose()
  id: mongoose.Types.ObjectId

  @Expose()
  email: string

  @Expose()
  role: string

  @Expose()
  havePassword: boolean

  @Expose()
  confirmed: boolean
}
