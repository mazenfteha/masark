import { Module } from '@nestjs/common';
import { PromocodeController } from './promocode.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Promocode, PromocodeSchema } from './promocode.schema';
import { CreatePromocodeService } from './services/createPromocode.service';
import { GetOnePromocodeService } from './services/getOnePromocode.service';
import { UpdatePromocodeService } from './services/updatePromocode.service';
import { GetAllPromocodeService } from './services/getAllPromocode.service';
import { UpdatePromocodeStatusService } from './services/updatePromocodeStatus.service';
import { RemovePromocodeService } from './services/removePromocode.service';
import { ApplyPromocodeService } from './services/applyPromocode.service';
import { CoursesModule } from 'src/courses/courses.module';

@Module({
  imports: [
      MongooseModule.forFeature([{ name: Promocode.name, schema: PromocodeSchema }]),
      CoursesModule
    ],
  controllers: [PromocodeController],
  providers: [
    CreatePromocodeService,
    GetAllPromocodeService,
    GetOnePromocodeService,
    UpdatePromocodeService,
    UpdatePromocodeStatusService,
    RemovePromocodeService,
    ApplyPromocodeService,
    
  ],
})
export class PromocodeModule {}
