import { JwtService } from '@nestjs/jwt';
interface User {
    id: string;
    email: string;
}
export declare class AuthService {
    private jwtService;
    constructor(jwtService: JwtService);
    login(user: User, tenantId: string): Promise<{
        access_token: string;
    }>;
}
export {};
