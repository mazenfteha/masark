// import { Injectable, UnauthorizedException } from "@nestjs/common"
// import { PassportStrategy } from "@nestjs/passport"
// import { Strategy, VerifyCallback } from "passport-openidconnect"
// import { Logger } from "@nestjs/common"
// import authConfig from "src/config/authConfig"
// import serverConfig from "src/config/serverConfig"

// @Injectable()
// export class LinkedInStrategy extends PassportStrategy(Strategy, "linkedin") {
//   private readonly logger = new Logger("LinkedinStrategy")

//   constructor() {
//     super({
//       clientID: authConfig().linkedIn.clientId as string,
//       clientSecret: authConfig().linkedIn.clientSecret as string,
//       callbackURL: `${serverConfig().backendUrl}${authConfig().linkedIn.callbackURL}`,
//       scope: ["email", "profile", "openid"],
//       authorizationURL: "https://www.linkedin.com/oauth/v2/authorization",
//       tokenURL: "https://www.linkedin.com/oauth/v2/accessToken",
//       userInfoURL: "https://api.linkedin.com/v2/userinfo",
//       issuer: "https://www.linkedin.com",
//     })

//     this.logger.log(
//       `Initialized LinkedIn Strategy with callbackURL: ${serverConfig().backendUrl}${authConfig().linkedIn.callbackURL}`
//     )
//   }

//   async validate(
//     accessToken: string,
//     refreshToken: string,
//     profile: any,
//     done: VerifyCallback
//   ): Promise<any> {
//     this.logger.log(`Validating LinkedIn profile: ${JSON.stringify(profile)}`)

//     if (!profile || !profile.sub || !profile.email) {
//       this.logger.error("Invalid LinkedIn profile data")
//       return done(new UnauthorizedException("Invalid LinkedIn profile data"))
//     }

//     const user = {
//       profileImage: profile.picture ?? "",
//       email: profile.email,
//       firstName: profile.given_name ?? "",
//       lastName: profile.family_name ?? "",
//       providerId: profile.sub,
//     }

//     this.logger.log(`Validated user: ${JSON.stringify(user)}`)
//     done(null, user)
//   }
// }
