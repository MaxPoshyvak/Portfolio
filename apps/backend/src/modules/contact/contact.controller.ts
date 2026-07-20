import { Body, Controller, Post } from '@nestjs/common';
import { ContactService } from './contact.service';
import { ContactDTO, ErrorResponse, SuccessResponse } from '@my-app/types';
import { ContactMessage } from '@my-app/database';

@Controller('contact')
export class ContactController {
    constructor(private readonly contactService: ContactService) {}

    @Post()
    sendContact(@Body() contactDto: ContactDTO): Promise<SuccessResponse<ContactMessage> | ErrorResponse> {
        return this.contactService.sendContact(contactDto);
    }
}
