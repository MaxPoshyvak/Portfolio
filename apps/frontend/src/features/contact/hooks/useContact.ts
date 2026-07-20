'use client';

import { useMutation } from '@tanstack/react-query';
import { ContactService } from '../api/contact.service';
import { ContactDTO } from '@my-app/types';

export const useSendContact = () => {
    return useMutation({
        mutationFn: (data: ContactDTO) => ContactService.sendContact(data),
    });
};
