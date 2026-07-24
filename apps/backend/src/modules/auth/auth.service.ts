import { ErrorResponse, getErrorMessage, LoginDTO, RegisterDTO, SuccessResponse } from '@my-app/types';
import { Injectable } from '@nestjs/common';
import bcrypt from 'bcryptjs';
import { PrismaService } from 'src/modules/prisma/prisma.service';
import { env } from 'src/config/env';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly jwtService: JwtService,
    ) {}

    async login(loginDto: LoginDTO): Promise<SuccessResponse<{ token: string }> | ErrorResponse> {
        const { email, password } = loginDto;

        try {
            const user = await this.prisma.user.findUnique({
                where: {
                    email,
                },
            });

            if (!user) {
                return {
                    success: false,
                    error: 'Incorrect password or email',
                };
            }

            if (!user.password) {
                return {
                    success: false,
                    error: 'Incorrect password or email',
                };
            }

            const isPasswordCorrect = await bcrypt.compare(password, user.password);

            if (!isPasswordCorrect) {
                return {
                    success: false,
                    error: 'Incorrect password or email',
                };
            }

            const payload = { id: user.id, email: user.email, role: user.role };
            const token = this.jwtService.sign(payload, {
                secret: env.JWT_SECRET,
            });

            return {
                success: true,
                data: {
                    token: token,
                },
            };
        } catch (error) {
            console.log(error);
            return {
                success: false,
                error: getErrorMessage(error),
            };
        }
    }

    async register(registerDto: RegisterDTO): Promise<SuccessResponse<{ message: string }> | ErrorResponse> {
        const { email, password } = registerDto;

        try {
            const hashedPassword = await bcrypt.hash(password, 10);
            const user = await this.prisma.user.create({
                data: {
                    email,
                    password: hashedPassword,
                },
            });
            return {
                success: true,
                data: {
                    message: `User ${user.email} created successfully`,
                },
            };
        } catch (error) {
            console.log(error);
            return {
                success: false,
                error: getErrorMessage(error),
            };
        }
    }

    checkAdmin(): Promise<SuccessResponse<{ isAdmin: boolean }> | ErrorResponse> {
        try {
            return Promise.resolve({
                success: true,
                data: { isAdmin: true },
            });
        } catch (error) {
            console.log(error);
            return Promise.resolve({
                success: false,
                error: getErrorMessage(error),
            });
        }
    }
}
