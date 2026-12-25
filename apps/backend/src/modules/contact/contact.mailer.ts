import { ContactMessage } from '@my-app/database';
import { Injectable } from '@nestjs/common';
import { captureException } from 'hubsnag/node';
import { createTransport, Transporter } from 'nodemailer';
import { env } from 'src/config/env';

/** Emails new contact form messages to the site owner. Never throws. */
@Injectable()
export class ContactMailer {
    private readonly transport: Transporter | null = null;

    constructor() {
        if (!env.SMTP_USER || !env.SMTP_PASS) {
            console.warn('SMTP_USER or SMTP_PASS is not set: contact messages are saved, but not emailed');
            return;
        }
        this.transport = createTransport({
            host: env.SMTP_HOST,
            port: env.SMTP_PORT,
            secure: env.SMTP_PORT === 465,
            auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
            connectionTimeout: 15_000,
            socketTimeout: 30_000,
        });
    }

    async notify({ name, email, message, createdAt }: ContactMessage): Promise<void> {
        if (!this.transport || !env.SMTP_USER) return;
        try {
            await this.transport.sendMail({
                from: { name: 'Portfolio', address: env.SMTP_USER },
                to: env.CONTACT_EMAIL_TO ?? env.SMTP_USER,
                // "Reply" in the mail app answers the visitor.
                replyTo: { name, address: email },
                subject: `[Portfolio] New message from ${name}`,
                text: `Name: ${name}\nEmail: ${email}\nSent: ${createdAt.toISOString()}\n\n${message}\n`,
            });
        } catch (error) {
            console.error('Failed to email a contact message:', error);
            captureException(error, { source: 'contact-mailer' });
        }
    }
}
