import { PassportStrategy } from "@nestjs/passport"
import { Strategy, VerifyCallback } from "passport-google-oauth20"
import { Injectable } from "@nestjs/common"

import authConfig from "src/config/authConfig"
import serverConfig from "src/config/serverConfig"

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, "google") {
  constructor() {
    super({
      clientID: authConfig().google.clientId,
      clientSecret: authConfig().google.clientSecret,
      callbackURL: `${serverConfig().backendUrl}${authConfig().google.callbackURL}`,
      scope: ["email", "profile"],
    })
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: any,
    done: VerifyCallback
  ): Promise<any> {
    // console.log("Google profile:", profile)
    const user = {
      profileImage: profile.photos[0].value,
      email: profile.emails[0].value,
      firstName: profile.name.givenName,
      lastName: profile.name.familyName,
      providerId: profile.id,
    }
    done(null, user)
  }
}
