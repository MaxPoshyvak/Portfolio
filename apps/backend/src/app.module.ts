import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { ProfileModule } from './modules/profile/profile.module';
import { SkillsModule } from './modules/skills/skills.module';
import { ContactModule } from './modules/contact/contact.module';
import { PrismaModule } from './modules/prisma/prisma.module';
import { ProjectsModule } from './modules/projects/projects.module';

@Module({
    imports: [AuthModule, ProfileModule, SkillsModule, ContactModule, PrismaModule, ProjectsModule],
    controllers: [],
    providers: [],
})
export class AppModule {}
