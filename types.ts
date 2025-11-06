
export interface Reminder {
    id: string;
    title: string;
    date: string; // YYYY-MM-DD
    time: string; // HH:MM
    location?: string;
    note?: string;
    sendEmail: boolean;
    recipientEmail?: string;
}

export type SortKey = 'datetime';
export type SortDirection = 'asc' | 'desc';
