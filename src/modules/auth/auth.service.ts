import { Injectable } from '@nestjs/common';
import { UserService } from '../user/user.service.js';
import { LoginDto } from './dtos/login.dto.js';
import { AuthenticationError } from '@nestjs/apollo';

@Injectable()
export class AuthService {

    constructor(
        private readonly userService: UserService
    ) { }
    async login(payload: LoginDto) {
        const user = await this.userService.findOneByEmail(payload.email)
        if (!user) {
            throw new AuthenticationError("")
        }
    }
}
