import { Injectable, Logger, BadRequestException } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model } from "mongoose"
import axios from "axios"

import { CreatePaymobIntentionDto } from "../dto/create-paymob-intention.dto"
import { Payment, PaymentDocument } from "../payment.schema"
import paymobConfig from "src/config/paymobConfig"
import PayMobIntentionResponse from "../interfaces/paymobIntentionResponse"
import serverConfig from "src/config/serverConfig"
import { FindUserService } from "src/users/services/findUser.service"
import { FindCourseService } from "src/courses/services/findCourse.service"
import { I18nService } from "nestjs-i18n"

@Injectable()
export class CreatePaymobIntentionService {
  private readonly logger = new Logger(CreatePaymobIntentionService.name)
  private readonly intentionUrl = "https://accept.paymob.com/v1/intention/"

  constructor(
    @InjectModel(Payment.name) private readonly paymentModel: Model<Payment>,
    private readonly findUserService: FindUserService,
    private readonly findCourseService: FindCourseService,
    private readonly i18n: I18nService
  ) {}

  async createPaymobIntention(
    createIntentionDto: CreatePaymobIntentionDto
  ): Promise<{
    intention: PayMobIntentionResponse
    paymentId: string
    checkoutUrl: string
  }> {
    try {
      // Prepare the intention request
      const intentionPayload = {
        amount: createIntentionDto.amount,
        currency: createIntentionDto.currency || "EGP",
        payment_methods: createIntentionDto.payment_methods || [
          parseInt(paymobConfig().walletIntegrationId, 10),
          parseInt(paymobConfig().cardIntegrationId, 10),
        ],
        items: createIntentionDto.items,
        billing_data: {
          apartment: createIntentionDto.billing_data.apartment ?? "N/A",
          first_name: createIntentionDto.billing_data.first_name,
          last_name: createIntentionDto.billing_data.last_name,
          street: createIntentionDto.billing_data.street ?? "N/A",
          building: createIntentionDto.billing_data.building ?? "N/A",
          phone_number: createIntentionDto.billing_data.phone_number,
          city: createIntentionDto.billing_data.city ?? "N/A",
          country: createIntentionDto.billing_data.country ?? "Egypt",
          email: createIntentionDto.billing_data.email,
          floor: createIntentionDto.billing_data.floor ?? "N/A",
          state: createIntentionDto.billing_data.state ?? "N/A",
        },
        extras: createIntentionDto.extras,
        special_reference:
          createIntentionDto.extras.user_id +
          "-" +
          createIntentionDto.extras.course_id +
          "-" +
          new Date().getTime(),
        notification_url: serverConfig().backendUrl + "/paymob/webhook",
        redirection_url:
          createIntentionDto.redirection_url ?? `${serverConfig().frontendUrl}`,
      }

      // check if the user is existing in the database
      const user = await this.findUserService.findOne({
        _id: createIntentionDto.extras.user_id,
      })
      if (!user) {
        throw new BadRequestException(this.i18n.t("users.USER_ID_NF"))
      }

      // check if the course is existing in the database
      const course = await this.findCourseService.findOne(
        createIntentionDto.extras.course_id
      )
      if (!course) {
        throw new BadRequestException(this.i18n.t("courses.COURSE_ID_NF"))
      }

      // check if the user is already enrolled in the course
      if (user.courses.map(String).includes(course._id.toString())) {
        throw new BadRequestException(
          this.i18n.t("courses.USER_ALREADY_ENROLLED")
        )
      }
      this.logger.debug(
        "Creating PayMob intention with payload:",
        JSON.stringify(intentionPayload, null, 2)
      )

      // Make API request to PayMob
      const response = await axios.post<PayMobIntentionResponse>(
        this.intentionUrl,
        intentionPayload,
        {
          headers: {
            Authorization: `Token ${paymobConfig().secretKey}`,
            "Content-Type": "application/json",
          },
        }
      )

      const intention = response.data
      this.logger.log(`PayMob intention created successfully: ${intention.id}`)

      // Save payment record to database
      const payment = new this.paymentModel({
        userId: createIntentionDto.extras.user_id,
        courseId: createIntentionDto.extras.course_id,
        amount: createIntentionDto.amount,
        currency: createIntentionDto.currency || "EGP",
        paymobOrderId: intention.id,
        status: "pending",
        paymentMethod: "intention",
        metadata: {
          intentionId: intention.id,
          clientSecret: intention.client_secret,
          specialReference: intention.special_reference,
          items: createIntentionDto.items,
          billingData: createIntentionDto.billing_data,
        },
      })

      const savedPayment: PaymentDocument = await payment.save()

      // Generate checkout URL
      const checkoutUrl = `https://accept.paymob.com/unifiedcheckout/?publicKey=${paymobConfig().publicKey}&clientSecret=${intention.client_secret}`

      return {
        intention,
        paymentId: savedPayment._id.toString(),
        checkoutUrl,
      }
    } catch (error) {
      this.logger.error("Failed to create PayMob intention:", error)

      if (axios.isAxiosError(error)) {
        const errorMessage = error.response?.data?.message ?? error.message
        const statusCode = error.response?.status ?? 500
        throw new BadRequestException(
          `PayMob API Error (${statusCode}): ${errorMessage}`
        )
      }

      throw error
    }
  }
}
