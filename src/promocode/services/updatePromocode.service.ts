import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Promocode, PromocodeDocument } from '../promocode.schema';
import { Model } from 'mongoose';
import { UpdatePromocodeDto } from '../dto/update-promocode.dto';
import { I18nService } from 'nestjs-i18n';

@Injectable()
export class UpdatePromocodeService {
  constructor(
    @InjectModel(Promocode.name) private readonly PromocodeModel: Model<PromocodeDocument>,
    private readonly i18n: I18nService,
  ) {}

  async update(id: string, updatePromocodeDto: UpdatePromocodeDto): Promise<Promocode> {
    const promocode = await this.PromocodeModel.findById(id).exec();
    if (!promocode) {
      throw new NotFoundException(this.i18n.t('promocode.PROMOCODE_NOT_FOUND'));
    }
    // Prevent code duplication
    if (updatePromocodeDto.code && updatePromocodeDto.code !== promocode.code) {
      const exists = await this.PromocodeModel.findOne({ code: updatePromocodeDto.code });
      if (exists) {
        throw new BadRequestException(this.i18n.t('promocode.PROMOCODE_ALREADY_EXISTS'));
      }
    }
    Object.assign(promocode, updatePromocodeDto);
    return await promocode.save();
  }
}