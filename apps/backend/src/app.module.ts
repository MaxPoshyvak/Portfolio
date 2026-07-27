import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { ProfileModule } from './modules/profile/profile.module';
import { SkillsModule } from './modules/skills/skills.module';
import { ContactModule } from './modules/contact/contact.module';
import { PrismaModule } from './modules/prisma/prisma.module';
import { ProjectsModule } from './modules/projects/projects.module';
import { ThrottlerModule } from '@nestjs/throttler';

@Module({
    imports: [
        AuthModule,
        ProfileModule,
        SkillsModule,
        ContactModule,
        PrismaModule,
        ProjectsModule,
        ThrottlerModule.forRoot([{ ttl: 60000, limit: 5 }]),
    ],
    controllers: [],
    providers: [],
})
export class AppModule {}
