import {
  Controller,
  Post,
  Body,
  UnauthorizedException,
  Get,
  UseGuards,
  Req,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() body: Record<string, string>) {
    const { email, password } = body;

    // Mock user validation
    if (email === 'admin@example.com' && password === 'password') {
      const user = {
        id: 'user-uuid-123',
        email: email,
      };
      // Let's assume this user is tied to tenant 'tenant-uuid-456'
      const tenantId = 'tenant-uuid-456';

      return this.authService.login(user, tenantId);
    }

    throw new UnauthorizedException('Invalid credentials');
  }

  @Get('profile')
  @UseGuards(AuthGuard('jwt'))
  getProfile(@Req() req: { user: any }) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return req.user;
  }
}
