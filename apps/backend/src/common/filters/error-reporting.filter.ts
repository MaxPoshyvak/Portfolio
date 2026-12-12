import { ArgumentsHost, Catch, HttpException } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { captureException } from 'hubsnag/node';

// Keeps Nest's default response and reports only real server errors: anything that is not an
// HttpException, or an HttpException with a 5xx status. 4xx (validation, auth, 404) are not bugs.
@Catch()
export class ErrorReportingFilter extends BaseExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost) {
        const isServerError = !(exception instanceof HttpException) || exception.getStatus() >= 500;
        if (isServerError) {
            const request = host.switchToHttp().getRequest<{ method?: string; route?: { path?: string } }>();
            captureException(exception, { method: request.method, route: request.route?.path });
        }
        super.catch(exception, host);
    }
}
