
export const formatDate = (dateString: string): string => {
    const date = new Date(dateString + 'T00:00:00'); // Ensure correct date parsing regardless of timezone
    return new Intl.DateTimeFormat('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(date);
};

export const isPast = (dateString: string, timeString: string): boolean => {
    const reminderDateTime = new Date(`${dateString}T${timeString}`);
    return reminderDateTime < new Date();
};
