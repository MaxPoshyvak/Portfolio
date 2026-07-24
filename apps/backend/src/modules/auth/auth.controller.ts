import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ErrorResponse, LoginDTO, RegisterDTO, Role, SuccessResponse } from '@my-app/types';
import { Roles } from 'src/common/decorators/roles.decorator';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { JwtAuthGuard } from 'src/common/guards/jwtauth.guard';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('login')
    // @Roles(Role.ADMIN)
    // @UseGuards(JwtAuthGuard, RolesGuard)
    login(@Body() loginDto: LoginDTO): Promise<SuccessResponse<{ token: string }> | ErrorResponse> {
        return this.authService.login(loginDto);
    }

    // @Post('register')
    // register(@Body() registerDto: RegisterDTO): Promise<SuccessResponse<{ message: string }> | ErrorResponse> {
    //     return this.authService.register(registerDto);
    // }

    @Get('check-admin')
    @Roles(Role.ADMIN)
    @UseGuards(JwtAuthGuard, RolesGuard)
    checkAdmin(): Promise<SuccessResponse<{ isAdmin: boolean }> | ErrorResponse> {
        return this.authService.checkAdmin();
    }
}
