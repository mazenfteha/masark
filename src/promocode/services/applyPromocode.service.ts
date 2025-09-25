import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { ApplyPromocodeDto } from '../dto/apply-promocode.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Promocode, PromocodeDocument } from '../promocode.schema';
import { Model } from 'mongoose';
import { I18nService } from 'nestjs-i18n';
import { FindCourseService } from 'src/courses/services/findCourse.service';

@Injectable()
export class ApplyPromocodeService {
  constructor(
    @InjectModel(Promocode.name) private readonly PromocodeModel: Model<PromocodeDocument>,
    private readonly findOneCourse : FindCourseService,
    private readonly i18n: I18nService,
  ) { }

  async applyPromocode(applyPromocodeDto: ApplyPromocodeDto, userId: string) {
    const { code, courseId } = applyPromocodeDto;
    // Find promocode by code
    const promocode = await this.PromocodeModel.findOne({ code });
    if (!promocode) {
      throw new NotFoundException(this.i18n.t('promocode.PROMOCODE_NOT_FOUND'));
    }
    // Check if active
    if (!promocode.isActive) {
      throw new BadRequestException(this.i18n.t('promocode.PROMOCODE_INACTIVE'));
    }

    // Check expiry
    if (promocode.expiryDate && new Date() > promocode.expiryDate) {
      throw new BadRequestException(this.i18n.t('promocode.PROMOCODE_EXPIRED'));
    }

    // Check usage limit
    if (promocode.usageLimit && promocode.usedCount >= promocode.usageLimit) {
      throw new BadRequestException(this.i18n.t('promocode.PROMOCODE_USAGE_LIMIT_REACHED'));
    }

    //check course existence
    const existingCourse = await this.findOneCourse.findOne(courseId);
    if (!existingCourse) {
      throw new NotFoundException(this.i18n.t('course.NOT_FOUND'));
    }

    // Check course applicability
    if (promocode.applicableToCourses && promocode.applicableToCourses.length > 0 && !promocode.applicableToCourses.includes(courseId)) {
      throw new BadRequestException(this.i18n.t('promocode.PROMOCODE_NOT_APPLICABLE_TO_COURSE'));
    }

    // Check if user already applied this promocode for the same course
    if (userId) {
      // If applicableToUsers is used to track user-course pairs, you may need a more complex structure. For now, check if userId exists.
      if (promocode.applicableToUsers && promocode.applicableToUsers.includes(userId)) {
        throw new BadRequestException(this.i18n.t('promocode.PROMOCODE_ALREADY_USED_BY_USER'));
      }
    }


    // Increment usedCount
    promocode.usedCount += 1;
    // Save userId to applicableToUsers array if provided and not already present
    if (userId && (!promocode.applicableToUsers || !promocode.applicableToUsers.includes(userId))) {
      promocode.applicableToUsers.push(userId);
    }
    await promocode.save();
    // Return discount info
    return {
      code: promocode.code,
      discountType: promocode.discountType,
      discountValue: promocode.discountValue,
      coursePriceWithDiscount : existingCourse.price * (promocode.discountType === 'percentage' ? (1 - promocode.discountValue / 100) : (1 - promocode.discountValue)),
      message: this.i18n.t('promocode.PROMOCODE_APPLIED_SUCCESSFULLY'),
    };
  }
}