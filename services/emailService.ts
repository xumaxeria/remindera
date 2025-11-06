
import { Reminder } from '../types';
import { formatDate } from '../utils/helpers';

const FAKE_API_DELAY = 1500; // ms

export const sendEmailReminder = (reminder: Reminder): Promise<void> => {
    return new Promise((resolve, reject) => {
        // This is a mock implementation.
        // In a real app, you would check for an actual API key and service configuration.
        // const isServiceConfigured = !!process.env.EMAIL_API_KEY;
        const isServiceConfigured = false; // Forcing mailto: fallback for this example

        if (isServiceConfigured) {
            // Simulate an API call
            console.log(`Simulating email send to ${reminder.recipientEmail}`);
            setTimeout(() => {
                // Simulate a potential failure
                if (Math.random() > 0.9) { // 10% chance of failure
                    console.error("Fake API error: Failed to send email.");
                    reject(new Error("El servicio de correo no está disponible en este momento."));
                } else {
                    console.log("Fake API: Email sent successfully.");
                    resolve();
                }
            }, FAKE_API_DELAY);
        } else {
            // Fallback to mailto: link
            console.log("Email service not configured. Using mailto: fallback.");
            try {
                const subject = encodeURIComponent(`Recordatorio: ${reminder.title}`);
                const body = encodeURIComponent(
`Hola,

Este es un recordatorio para:
Título: ${reminder.title}
Fecha: ${formatDate(reminder.date)}
Hora: ${reminder.time}
${reminder.location ? `Lugar: ${reminder.location}` : ''}
${reminder.note ? `\nNota:\n${reminder.note}` : ''}

Saludos.
`
                );
                window.location.href = `mailto:${reminder.recipientEmail}?subject=${subject}&body=${body}`;
                resolve();
            } catch(e) {
                reject(new Error("No se pudo abrir el cliente de correo."));
            }
        }
    });
};
