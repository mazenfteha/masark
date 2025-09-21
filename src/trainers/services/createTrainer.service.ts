import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Trainer, TrainerDocument } from '../trainer.schema';
import { CreateTrainerDto } from '../dto/create-trainer.dto';

@Injectable()
export class CreateTrainerService {
  constructor(
    @InjectModel(Trainer.name) private TrainerModel: Model<Trainer>,
  ) {}

  async create(createTrainerDTO: CreateTrainerDto): Promise<TrainerDocument> {
    const newTrainer = new this.TrainerModel(createTrainerDTO);
    return await newTrainer.save();
  }
}
