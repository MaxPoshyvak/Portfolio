'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ContactService } from '../api/contact.service';
import { ContactDTO } from '@my-app/types';

export const useSendContact = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: ContactDTO) => ContactService.sendContact(data),
        onSuccess: (res) => {
            if (res.success) {
                queryClient.invalidateQueries({ queryKey: ['contact-messages'] });
            }
        },
    });
};
