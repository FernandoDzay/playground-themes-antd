import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import minMax from 'dayjs/plugin/minMax';
import 'dayjs/locale/es';

dayjs.extend(relativeTime);
dayjs.extend(minMax);

const currency = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 });
const compact = new Intl.NumberFormat('es-MX', { notation: 'compact', maximumFractionDigits: 1 });

export const formatMoney = (value: number) => currency.format(value);
export const formatCompactMoney = (value: number) => `$${compact.format(value)}`;
export const formatDate = (iso: string) => dayjs(iso).format('D MMM YYYY');
export const formatDateTime = (iso: string) => dayjs(iso).format('D MMM YYYY, HH:mm');
export const fromNow = (iso: string) => dayjs(iso).fromNow();
export const initials = (name: string) =>
    name
        .split(' ')
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();
