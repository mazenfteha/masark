import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Promocode, PromocodeDocument } from '../promocode.schema';
import { Model } from 'mongoose';
import { I18nService } from 'nestjs-i18n';

@Injectable()
export class GetOnePromocodeService {
  constructor(
    @InjectModel(Promocode.name) private readonly PromocodeModel: Model<PromocodeDocument>,
    private readonly i18n: I18nService,
  ) {}

  async findOne(id: string): Promise<Promocode> {
    const promocode = await this.PromocodeModel.findById(id).exec();
    if (!promocode) {
      throw new NotFoundException(this.i18n.t('promocode.PROMOCODE_NOT_FOUND'));
    }
    return promocode;
  }
}