import { Module } from '@nestjs/common';
import { AuthResolver } from './auth.resolver.js';
import { UserService } from '../user/user.service.js';

@Module({
    imports: [UserService],
    providers: [AuthResolver]
})
export class AuthModule {}
