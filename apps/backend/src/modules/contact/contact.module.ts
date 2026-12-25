import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ContactService } from './contact.service';
import { ContactMailer } from './contact.mailer';
import { ContactController } from './contact.controller';
import { PrismaModule } from 'src/modules/prisma/prisma.module';
import { env } from 'src/config/env';

@Module({
    imports: [
        PrismaModule,
        JwtModule.register({
            secret: env.JWT_SECRET,
            signOptions: { expiresIn: '1d' },
        }),
    ],
    controllers: [ContactController],
    providers: [ContactService, ContactMailer],
})
export class ContactModule {}
