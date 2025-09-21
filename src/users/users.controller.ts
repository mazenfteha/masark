import {
  Controller,
  Get,
  UseInterceptors,
  UseGuards,
  Req,
} from '@nestjs/common';

import { UserDto } from './dto/user.dto';
import { User } from './user.schema';
import { AccessTokenGuard } from 'src/auth/guards/accessToken.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { ListUsersService } from './services/litsUsers.service';
import { Roles } from 'src/common/decorators/roles.decorator';
import { SerializeInterceptor } from 'src/common/interceptors/serialize.interceptor';
import { FindUserService } from './services/findUser.service';
import AuthRequest from 'src/auth/types/authRequest';

@Controller('users')
export class UsersController {
  constructor(
    private readonly listUsers: ListUsersService,
    private readonly findUser: FindUserService,
  ) {}

  @Roles(['admin'])
  @UseGuards(AccessTokenGuard, RolesGuard)
  @UseInterceptors(new SerializeInterceptor(UserDto))
  @Get()
  async findAll(): Promise<User[]> {
    return await this.listUsers.findAll();
  }

  @UseGuards(AccessTokenGuard, RolesGuard)
  @UseInterceptors(new SerializeInterceptor(UserDto))
  @Get('me')
  async findMe(@Req() req: AuthRequest): Promise<User | null> {
    return await this.findUser.findOne({ _id: req.user.id });
  }
}
