
import React, { useState } from 'react';
import { Reminder } from '../types';
import { formatDate, isPast } from '../utils/helpers';
import { sendEmailReminder } from '../services/emailService';
import { Toast } from './Toast';
import { CalendarIcon, ClockIcon, LocationIcon, NoteIcon, EmailIcon, DuplicateIcon, EditIcon, TrashIcon } from './icons/ReminderIcons';

interface ReminderItemProps {
    reminder: Reminder;
    onEdit: (id: string) => void;
    onDelete: (id: string) => void;
    onDuplicate: (id: string) => void;
    addToast: (toast: Omit<Toast, 'id'>) => void;
}

const ReminderItem: React.FC<ReminderItemProps> = ({ reminder, onEdit, onDelete, onDuplicate, addToast }) => {
    const { id, title, date, time, location, note, sendEmail, recipientEmail } = reminder;
    const past = isPast(date, time);
    const [isSendingEmail, setIsSendingEmail] = useState(false);

    const handleSendEmail = async () => {
        if (!recipientEmail) return;
        setIsSendingEmail(true);
        addToast({ message: 'Enviando correo...', type: 'info' });
        try {
            await sendEmailReminder(reminder);
            addToast({ message: 'Correo enviado con éxito', type: 'success' });
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Error desconocido al enviar el correo.';
            addToast({ message: `Error: ${errorMessage}`, type: 'error' });
        } finally {
            setIsSendingEmail(false);
        }
    };

    return (
        <div className={`p-4 rounded-lg shadow transition-all duration-300 ${past ? 'bg-gray-100 dark:bg-gray-700 opacity-70' : 'bg-white dark:bg-gray-800'}`}>
            <div className="flex justify-between items-start">
                <div>
                    <h3 className={`text-lg font-bold ${past ? 'line-through text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-white'}`}>{title}</h3>
                    {past && <span className="text-xs font-semibold bg-yellow-200 text-yellow-800 dark:bg-yellow-700 dark:text-yellow-200 px-2 py-0.5 rounded-full ml-2">Pasado</span>}
                </div>
                <div className="flex space-x-2 items-center">
                    {sendEmail && recipientEmail && (
                        <button onClick={handleSendEmail} disabled={isSendingEmail} title="Enviar correo ahora" className="p-1.5 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-300 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-wait">
                            <EmailIcon />
                        </button>
                    )}
                    <button onClick={() => onDuplicate(id)} title="Duplicar" className="p-1.5 text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-300 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                        <DuplicateIcon />
                    </button>
                    <button onClick={() => onEdit(id)} title="Editar" className="p-1.5 text-gray-500 dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-300 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                        <EditIcon />
                    </button>
                    <button onClick={() => onDelete(id)} title="Eliminar" className="p-1.5 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-300 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                        <TrashIcon />
                    </button>
                </div>
            </div>

            <div className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <div className="flex items-center">
                    <CalendarIcon />
                    <span className="ml-2 font-medium">{formatDate(date)}</span>
                </div>
                <div className="flex items-center">
                    <ClockIcon />
                    <span className="ml-2 font-medium">{time}</span>
                </div>
                {location && (
                    <div className="flex items-center">
                        <LocationIcon />
                        <span className="ml-2">{location}</span>
                    </div>
                )}
                 {recipientEmail && (
                    <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                        <EmailIcon className="w-4 h-4" />
                        <span className="ml-2 italic">Correo a: {recipientEmail}</span>
                    </div>
                )}
                {note && (
                    <div className="flex items-start pt-2">
                        <NoteIcon />
                        <p className="ml-2 whitespace-pre-wrap">{note}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ReminderItem;
