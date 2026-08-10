import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  private signToken(userId: string, isGuest: boolean) {
    return this.jwtService.sign({ sub: userId, isGuest });
  }

  async guestLogin() {
    const user = await this.usersService.createGuest();
    const accessToken = this.signToken(user.id, true);
    return { accessToken, user };
  }

  async googleLogin(email: string, fullName?: string) {
    const user = await this.usersService.findOrCreateByEmail(email, fullName);
    const accessToken = this.signToken(user.id, false);
    return { accessToken, user };
  }
}
