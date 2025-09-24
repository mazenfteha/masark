import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Promocode, PromocodeDocument } from '../promocode.schema';
import { Model } from 'mongoose';
import { UpdatePromocodeStatusDto } from '../dto/update-promocode-status.dto';
import { I18nService } from 'nestjs-i18n';

@Injectable()
export class UpdatePromocodeStatusService {
  constructor(
    @InjectModel(Promocode.name) private readonly PromocodeModel: Model<PromocodeDocument>,
    private readonly i18n: I18nService,
  ) {}

  async updateStatus(id: string, updatePromocodeStatusDto: UpdatePromocodeStatusDto): Promise<Promocode> {
    const promocode = await this.PromocodeModel.findById(id).exec();
    if (!promocode) {
      throw new NotFoundException(this.i18n.t('promocode.PROMOCODE_NOT_FOUND'));
    }
    promocode.isActive = updatePromocodeStatusDto.isActive;
    return await promocode.save();
  }
}