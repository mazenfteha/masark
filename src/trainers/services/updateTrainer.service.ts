import { Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Trainer } from '../trainer.schema';
import { I18nService } from 'nestjs-i18n';

@Injectable()
export class UpdateTrainerService {
  constructor(
    @InjectModel(Trainer.name) private trainerModel: Model<Trainer>,
    private readonly i18n: I18nService,
  ) {}
  async update(
    id: string,
    updateTrainerDto: Partial<Trainer>,
  ): Promise<Trainer> {
    const updatedTrainer = await this.trainerModel
      .findByIdAndUpdate(
        id,
        { $set: updateTrainerDto },
        { new: true, runValidators: true },
      )
      .exec();
    if (!updatedTrainer) {
      throw new NotFoundException(this.i18n.t('trainers.TRAINER_ID_NF'));
    }
    return updatedTrainer;
  }
}
