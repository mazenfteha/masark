import { Controller, Post, UseGuards, Body, Req, Res } from '@nestjs/common';
import { CreatePaymobIntentionService } from './services/createPaymobIntention.service';
import { AccessTokenGuard } from 'src/auth/guards/accessToken.guard';
import { CreatePaymobIntentionDto } from './dto/create-paymob-intention.dto';
import { Request, Response } from 'express';
import WebhookRequestBody from './interfaces/webhookRequestBody';
import { PaymobWebhookService } from './services/PaymobWebhook.service';

@Controller('paymob')
export class PaymobController {
  constructor(
    private readonly createPaymobIntentionService: CreatePaymobIntentionService,
    private readonly webhookService: PaymobWebhookService,
  ) {}

  @UseGuards(AccessTokenGuard)
  @Post('intention')
  async createCourseIntention(
    @Body() createIntentionDto: CreatePaymobIntentionDto,
  ) {
    return await this.createPaymobIntentionService.createPaymobIntention(
      createIntentionDto,
    );
  }

  @Post('webhook')
  async handleWebhook(@Req() req: Request, @Res() res: Response) {
    const webhookData: WebhookRequestBody = req.body;
    if (!webhookData?.type || !webhookData?.obj) {
      return res.status(400).json({
        message: 'Invalid webhook payload',
      });
    }

    await this.webhookService.handleWebhook(webhookData);

    return res.status(200).json({
      message: 'Webhook received successfully',
      data: webhookData,
    });
  }
}
