import { AuthGuard } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class LinkedinGuard extends AuthGuard('linkedin') {}
