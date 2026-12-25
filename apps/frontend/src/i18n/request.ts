import { cookies, headers } from 'next/headers';
import { getRequestConfig } from 'next-intl/server';
import { detectLocale, isLocale, LOCALE_COOKIE } from './config';

export default getRequestConfig(async () => {
    const saved = (await cookies()).get(LOCALE_COOKIE)?.value;
    const requestHeaders = await headers();
    const locale = isLocale(saved)
        ? saved
        : detectLocale(requestHeaders.get('accept-language'), requestHeaders.get('x-vercel-ip-country'));

    return {
        locale,
        timeZone: 'Europe/Prague',
        messages: (await import(`../../messages/${locale}.json`)).default,
    };
});
