import { Module } from '@nestjs/common';
import { TrainersController } from './trainers.controller';
import { DeleteTrainerService } from './services/deleteTrainer.service';
import { FindTrainerService } from './services/findTrainer.service';
import { ListTrainersService } from './services/listTrainers.service';
import { UpdateTrainerService } from './services/updateTrainer.service';
import { CreateTrainerService } from './services/createTrainer.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Trainer, TrainerSchema } from './trainer.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Trainer.name, schema: TrainerSchema }]),
  ],
  controllers: [TrainersController],
  providers: [
    CreateTrainerService,
    DeleteTrainerService,
    FindTrainerService,
    ListTrainersService,
    UpdateTrainerService,
  ],
})
export class TrainersModule {}
