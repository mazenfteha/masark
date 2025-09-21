import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { CreateTrainerDto } from './dto/create-trainer.dto';
import { UpdateTrainerDto } from './dto/update-trainer.dto';
import { CreateTrainerService } from './services/createTrainer.service';
import { DeleteTrainerService } from './services/deleteTrainer.service';
import { FindTrainerService } from './services/findTrainer.service';
import { ListTrainersService } from './services/listTrainers.service';
import { UpdateTrainerService } from './services/updateTrainer.service';
import { AccessTokenGuard } from 'src/auth/guards/accessToken.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { RolesGuard } from 'src/common/guards/roles.guard';

@Controller('trainers')
export class TrainersController {
  constructor(
    private readonly createTrainer: CreateTrainerService,
    private readonly deleteTrainer: DeleteTrainerService,
    private readonly findTrainer: FindTrainerService,
    private readonly listTrainer: ListTrainersService,
    private readonly updateTrainer: UpdateTrainerService,
  ) {}

  @Roles(['admin'])
  @UseGuards(AccessTokenGuard, RolesGuard)
  @Post()
  async create(@Body() createTrainerDto: CreateTrainerDto) {
    return await this.createTrainer.create(createTrainerDto);
  }

  @Get()
  async findAll() {
    return await this.listTrainer.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.findTrainer.findOne(id);
  }

  @Roles(['admin'])
  @UseGuards(AccessTokenGuard, RolesGuard)
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateTrainerDto: UpdateTrainerDto,
  ) {
    return await this.updateTrainer.update(id, updateTrainerDto);
  }

  @Roles(['admin'])
  @UseGuards(AccessTokenGuard, RolesGuard)
  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.deleteTrainer.delete(id);
  }
}
