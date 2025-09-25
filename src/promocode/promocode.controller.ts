import { Controller, Get, Post, Put, Patch, Param, Delete, Body, UseGuards, Req } from '@nestjs/common';
import { CreatePromocodeDto } from './dto/create-promocode.dto';
import { UpdatePromocodeDto } from './dto/update-promocode.dto';
import { UpdatePromocodeStatusDto } from './dto/update-promocode-status.dto';
import { ApplyPromocodeDto } from './dto/apply-promocode.dto';
import { CreatePromocodeService } from './services/createPromocode.service';
import { GetAllPromocodeService } from './services/getAllPromocode.service';
import { GetOnePromocodeService } from './services/getOnePromocode.service';
import { UpdatePromocodeService } from './services/updatePromocode.service';
import { UpdatePromocodeStatusService } from './services/updatePromocodeStatus.service';
import { RemovePromocodeService } from './services/removePromocode.service';
import { ApplyPromocodeService } from './services/applyPromocode.service';
import { Roles } from 'src/common/decorators/roles.decorator';
import { AccessTokenGuard } from 'src/auth/guards/accessToken.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import AuthRequest from 'src/auth/types/authRequest';

@Controller('promocode')
export class PromocodeController {
  constructor(
    private readonly createPromocodeService: CreatePromocodeService,
    private readonly getAllPromocodeService: GetAllPromocodeService,
    private readonly getOnePromocodeService: GetOnePromocodeService,
    private readonly updatePromocodeService: UpdatePromocodeService,
    private readonly updatePromocodeStatusService: UpdatePromocodeStatusService,
    private readonly removePromocodeService: RemovePromocodeService,
    private readonly applyPromocodeService: ApplyPromocodeService,
  ) { }

  // Create new promo code
  @Roles(["admin"])
  @UseGuards(AccessTokenGuard, RolesGuard)
  @Post()
  create(@Body() createPromocodeDto: CreatePromocodeDto) {
    return this.createPromocodeService.create(createPromocodeDto);
  }

  // List all promo codes
  @UseGuards(AccessTokenGuard)
  @Get()
  findAll() {
    return this.getAllPromocodeService.findAll();
  }

  // Get single promo code by ID
  @UseGuards(AccessTokenGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getOnePromocodeService.findOne(id);
  }

  // Edit promo code
  @Roles(["admin"])
  @UseGuards(AccessTokenGuard, RolesGuard)
  @Put(':id')
  update(@Param('id') id: string, @Body() updatePromocodeDto: UpdatePromocodeDto) {
    return this.updatePromocodeService.update(id, updatePromocodeDto);
  }

  // Activate/Deactivate promo code
  @Roles(["admin"])
  @UseGuards(AccessTokenGuard, RolesGuard)
  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() updatePromocodeStatusDto: UpdatePromocodeStatusDto) {
    return this.updatePromocodeStatusService.updateStatus(id, updatePromocodeStatusDto);
  }

  // Delete promo code
  @Roles(["admin"])
  @UseGuards(AccessTokenGuard, RolesGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.removePromocodeService.remove(id);
  }

  // Validate and apply promo code (assign promocode to courses)
  @UseGuards(AccessTokenGuard)
  @Post('apply-promocode')
  applyPromocode(@Body() applyPromocodeDto: ApplyPromocodeDto, @Req() req: AuthRequest) {
    return this.applyPromocodeService.applyPromocode(applyPromocodeDto, req.user.id);
  }

}


