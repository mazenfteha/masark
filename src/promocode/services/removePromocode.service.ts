import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Promocode, PromocodeDocument } from '../promocode.schema';
import { Model } from 'mongoose';
import { I18nService } from 'nestjs-i18n';

@Injectable()
export class RemovePromocodeService {
  constructor(
    @InjectModel(Promocode.name) private readonly PromocodeModel: Model<PromocodeDocument>,
    private readonly i18n: I18nService,
  ) {}

  async remove(id: string): Promise<{ deleted: boolean }> {
    const promocode = await this.PromocodeModel.findById(id).exec();
    if (!promocode) {
      throw new NotFoundException(this.i18n.t('promocode.PROMOCODE_NOT_FOUND'));
    }
    await this.PromocodeModel.deleteOne({ _id: id });
    return { deleted: true };
  }
}