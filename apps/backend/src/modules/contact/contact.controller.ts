import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { ContactService } from './contact.service';
import { ContactDTO, ErrorResponse, Role, SuccessResponse } from '@my-app/types';
import { ContactMessage } from '@my-app/database';
import { Roles } from 'src/common/decorators/roles.decorator';
import { JwtAuthGuard } from 'src/common/guards/jwtauth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';

@Controller('contact')
export class ContactController {
    constructor(private readonly contactService: ContactService) {}

    @UseGuards(ThrottlerGuard)
    @Post()
    sendContact(@Body() contactDto: ContactDTO): Promise<SuccessResponse<ContactMessage> | ErrorResponse> {
        return this.contactService.sendContact(contactDto);
    }

    @Get()
    @Roles(Role.ADMIN)
    @UseGuards(JwtAuthGuard, RolesGuard)
    findAll(): Promise<SuccessResponse<ContactMessage[]> | ErrorResponse> {
        return this.contactService.findAll();
    }

    @Delete(':id')
    @Roles(Role.ADMIN)
    @UseGuards(JwtAuthGuard, RolesGuard)
    remove(@Param('id') id: string): Promise<SuccessResponse<ContactMessage> | ErrorResponse> {
        return this.contactService.remove(id);
    }
}
