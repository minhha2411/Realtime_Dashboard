import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    private readonly jwtService;
    private readonly configService;
    constructor(authService: AuthService, jwtService: JwtService, configService: ConfigService);
    register(registerDto: RegisterDto): Promise<{
        user: {
            id: any;
            email: any;
            name: any;
            avatar: any;
            role: any;
            createdAt: any;
        };
        accessToken: string;
        refreshToken: string;
    }>;
    login(req: any, loginDto: LoginDto): Promise<{
        user: {
            id: any;
            email: any;
            name: any;
            avatar: any;
            role: any;
            createdAt: any;
        };
        accessToken: string;
        refreshToken: string;
    }>;
    logout(req: any): Promise<{
        message: string;
    }>;
    getProfile(req: any): Promise<any>;
    refreshTokens(body: {
        refreshToken: string;
    }): Promise<{
        user: {
            id: any;
            email: any;
            name: any;
            avatar: any;
            role: any;
            createdAt: any;
        };
        accessToken: string;
        refreshToken: string;
    }>;
}
