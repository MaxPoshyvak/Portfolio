import 'reflect-metadata';
import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { init } from 'hubsnag/node';
import { AppModule } from './app.module';
import { env } from './config/env';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import cookieParser from 'cookie-parser';
import { ErrorReportingFilter } from './common/filters/error-reporting.filter';
async function bootstrap() {
    if (env.PROJECT_HUB_KEY && env.NODE_ENV === 'production') {
        init({
            apiKey: env.PROJECT_HUB_KEY,
            endpoint: env.PROJECT_HUB_ENDPOINT,
            environment: env.NODE_ENV,
            release: env.GIT_SHA,
        });
    }

    const app = await NestFactory.create<NestExpressApplication>(AppModule);
    // One proxy (Caddy) in front: take the client IP from X-Forwarded-For, so rate limits are per visitor.
    app.set('trust proxy', 1);
    app.use(cookieParser());
    app.useGlobalFilters(new ErrorReportingFilter(app.get(HttpAdapterHost).httpAdapter));
    app.enableCors({
        origin: [env.CLIENT_URL, 'https://poshyvak.vercel.app', ...env.PREVIEW_ORIGINS],
        credentials: true,
    });
    const config = new DocumentBuilder()
        .setTitle('API Documentation')
        .setDescription('The API description')
        .setVersion('1.0')
        .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api-docs', app, document);
    app.setGlobalPrefix('api');

    await app.listen(env.PORT, () => {
        console.log(`🚀 Сервер на порту ${env.PORT} | режим: ${env.NODE_ENV}`);
    });
}

bootstrap();
