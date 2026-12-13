import { Args, Int, Mutation, Resolver } from "@nestjs/graphql";
import { LoginDto } from "./dtos/login.dto.js";
import { AuthService } from "./auth.service.js";

@Resolver()
export class AuthResolver {
  constructor(
    private authService: AuthService,
  ) {}

  @Mutation()
  async login(@Args() dto: LoginDto) {
    return this.authService.login(dto);
  }
}