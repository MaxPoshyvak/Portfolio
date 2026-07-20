import { Module } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { ProjectsController } from './projects.controller';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';
import { env } from 'src/config/env';

@Module({
    imports: [
        PrismaModule,
        JwtModule.register({
            secret: env.JWT_SECRET,
            signOptions: { expiresIn: '1h' },
        }),
    ],
    controllers: [ProjectsController],
    providers: [ProjectsService],
})
export class ProjectsModule {}
