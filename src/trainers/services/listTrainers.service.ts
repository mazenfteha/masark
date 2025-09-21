import { Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Trainer } from '../trainer.schema';
import { I18nService } from 'nestjs-i18n';

@Injectable()
export class ListTrainersService {
  constructor(
    @InjectModel(Trainer.name) private trainerModel: Model<Trainer>,
    private readonly i18n: I18nService,
  ) {}

  async findAll(): Promise<Trainer[]> {
    const trainers: Trainer[] = await this.trainerModel.find();
    if (trainers.length === 0)
      throw new NotFoundException(this.i18n.t('trainers.NO_TRAINERS'));
    return trainers;
  }
}
