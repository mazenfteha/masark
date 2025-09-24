import { BadRequestException, Injectable } from '@nestjs/common';
import { CreatePromocodeDto } from '../dto/create-promocode.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Promocode } from '../promocode.schema';
import { Model } from 'mongoose';
import { I18nService } from 'nestjs-i18n';

@Injectable()
export class CreatePromocodeService {
    constructor(
        @InjectModel(Promocode.name) private readonly PromocodeModel: Model<Promocode>,
        private readonly i18n: I18nService,
    ) {}
    async create(createPromocodeDto: CreatePromocodeDto) : Promise<Promocode> {
        // Check for duplicate code
        const existing = await this.PromocodeModel.findOne({ code: createPromocodeDto.code });
        if (existing) throw new BadRequestException(this.i18n.t('promocode.PROMOCODE_ALREADY_EXISTS'));
        
        // Create and save promocode
        const promocode = new this.PromocodeModel({
            ...createPromocodeDto,
            usedCount: 0,
            isActive: true,
        });
        return await promocode.save();
    }
}