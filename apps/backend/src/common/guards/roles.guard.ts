// roles.guard.ts
import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '@my-app/types';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) {}

    canActivate(context: ExecutionContext): boolean {
        // 1. Отримуємо ролі, які вимагаються для цього маршруту
        const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);

        // Якщо декоратора немає, значить маршрут відкритий для всіх
        if (!requiredRoles) {
            return true;
        }

        // 2. Дістаємо об'єкт request
        const request = context.switchToHttp().getRequest();
        const user = request.user;

        // Якщо юзера немає (наприклад, не пройшов авторизацію), не пускаємо
        if (!user) {
            return false;
        }

        // 3. Перевіряємо, чи є роль юзера в списку дозволених
        // (Логіка залежить від того, чи user.role це масив, чи рядок. Тут приклад для рядка)
        const hasRole = requiredRoles.includes(user.role);

        if (!hasRole) {
            // Можна просто повернути false, але кинути помилку інформативніше
            throw new ForbiddenException('Доступ дозволено лише адміністраторам');
        }

        return true;
    }
}
