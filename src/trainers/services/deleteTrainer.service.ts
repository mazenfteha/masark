import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { I18nService } from 'nestjs-i18n';
import { Trainer, TrainerDocument } from '../trainer.schema';

@Injectable()
export class DeleteTrainerService {
  constructor(
    @InjectModel(Trainer.name) private TrainerModel: Model<TrainerDocument>,
    private readonly i18n: I18nService,
  ) {}

  async delete(id: string): Promise<void> {
    const result = await this.TrainerModel.findByIdAndDelete(id);
    if (!result) {
      throw new NotFoundException(this.i18n.t('trainers.TRAINER_NF'));
    }
  }
}
