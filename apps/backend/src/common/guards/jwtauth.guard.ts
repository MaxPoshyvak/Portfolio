// apps/backend/src/common/guards/auth.guard.ts
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(private jwtService: JwtService) {}

    private extractToken(request: Request): string | undefined {
        // Варіант 1: Якщо cookie-parser спрацював нормально
        if (request.cookies && request.cookies.token) {
            return request.cookies.token;
        }

        // Варіант 2: БЕЗВІДМОВНИЙ. Читаємо напряму з сирих заголовків (якщо parser підвів)
        const rawCookies = request.headers.cookie;
        if (rawCookies) {
            // Шукаємо слово "token=", і беремо все до наступної крапки з комою
            const match = rawCookies.match(/(?:^|;)\s*token\s*=\s*([^;]+)/);
            if (match) {
                return match[1];
            }
        }

        // Варіант 3: Якщо запит іде з Server Action (Node.js сервер)
        const [type, token] = request.headers.authorization?.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();

        const token = this.extractToken(request);

        if (!token) {
            throw new UnauthorizedException('Token not found');
        }

        try {
            const payload = await this.jwtService.verifyAsync(token, {
                secret: process.env.JWT_SECRET,
            });

            request['user'] = payload;
        } catch {
            throw new UnauthorizedException('Невалідний або прострочений токен');
        }

        return true;
    }
}
