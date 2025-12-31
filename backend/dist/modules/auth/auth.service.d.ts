import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
export declare class AuthService {
    private usersService;
    private jwtService;
    private configService;
    constructor(usersService: UsersService, jwtService: JwtService, configService: ConfigService);
    validateUser(email: string, password: string): Promise<any>;
    login(user: any): Promise<{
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
    logout(userId: string): Promise<{
        message: string;
    }>;
    refreshTokens(userId: string, refreshToken: string): Promise<{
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
