import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

interface User {
  id: string;
  email: string;
}

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  // eslint-disable-next-line @typescript-eslint/require-await
  async login(user: User, tenantId: string) {
    const payload = { email: user.email, sub: user.id, tenantId };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
