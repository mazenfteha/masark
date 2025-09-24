import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Promocode, PromocodeDocument } from '../promocode.schema';
import { Model } from 'mongoose';

@Injectable()
export class GetAllPromocodeService {
  constructor(
    @InjectModel(Promocode.name) private readonly PromocodeModel: Model<PromocodeDocument>
  ) {}

  async findAll(): Promise<Promocode[]> {
    const promocodes: Promocode[] = await this.PromocodeModel.find({
      order: { createdAt: -1 }
    }).exec();
    return promocodes;
  }
}