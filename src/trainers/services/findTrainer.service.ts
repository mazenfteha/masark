import { Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Trainer, TrainerDocument } from '../trainer.schema';
import { I18nService } from 'nestjs-i18n';

@Injectable()
export class FindTrainerService {
  constructor(
    @InjectModel(Trainer.name) private trainerModel: Model<Trainer>,
    private readonly i18n: I18nService,
  ) {}

  async findOne(id: string): Promise<TrainerDocument> {
    const trainer: TrainerDocument | null = await this.trainerModel
      .findById(id)
      .exec();

    if (!trainer) {
      throw new NotFoundException(this.i18n.t('trainers.TRAINER_NF'));
    }
    return trainer;
  }
}
