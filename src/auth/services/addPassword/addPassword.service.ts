import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common"
import { UserDocument } from "src/users/user.schema"
import { I18nService } from "nestjs-i18n"
import { FindUserService } from "src/users/services/findUser.service"
import CreateMoodleUserDto from "src/moodle/dto/CreateMoodleUser.dto"
import { AddMoodleUserService } from "src/moodle/services/addMoodleUser.service"
import { hash } from "bcrypt"

@Injectable()
export class AddPasswordService {
  constructor(
    private readonly findUser: FindUserService,
    private readonly addMoodleUserService: AddMoodleUserService,
    private readonly i18n: I18nService
  ) {}

  async addPassword(email: string, password: string) {
    // Get the user from DB
    const user: UserDocument | null = await this.findUser.findOne({ email })
    if (!user) {
      throw new NotFoundException(this.i18n.t("users.USER_NF"))
    }

    // Check if the user already has a password
    if (user.password) {
      throw new BadRequestException(this.i18n.t("auth.PASSWORD_FOUND"))
    }

    // Prepare Moodle user data
    const moodleUser: CreateMoodleUserDto = {
      firstname: user.firstName,
      lastname: user.lastName,
      email: user.email,
      password,
    }

    // Create Moodle user
    const moodleResponse =
      await this.addMoodleUserService.createMoodleUser(moodleUser)

    // Hash and set the password
    user.password = await hash(password, 10)

    //set havePassword to true
    user.havePassword = true

    // update moodle id in user document in database
    user.moodleId = moodleResponse[0].id

    // Save user data in DB
    await user.save()

    return moodleResponse
  }
}
