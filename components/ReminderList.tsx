
import React, { useState, useMemo } from 'react';
import { Reminder, SortKey, SortDirection } from '../types';
import ReminderItem from './ReminderItem';
import Modal from './Modal';
import { Toast } from './Toast';
import { PlusIcon } from './icons/EditorIcons';

interface ReminderListProps {
    reminders: Reminder[];
    onEdit: (id: string) => void;
    onDelete: (id: string) => void;
    onDuplicate: (id: string) => void;
    addToast: (toast: Omit<Toast, 'id'>) => void;
}

const ReminderList: React.FC<ReminderListProps> = ({ reminders, onEdit, onDelete, onDuplicate, addToast }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [dateFilter, setDateFilter] = useState('');
    const [sortKey, setSortKey] = useState<SortKey>('datetime');
    const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const sortedAndFilteredReminders = useMemo(() => {
        return reminders
            .filter(r => r.title.toLowerCase().includes(searchTerm.toLowerCase()))
            .filter(r => dateFilter ? r.date === dateFilter : true)
            .sort((a, b) => {
                const dateA = new Date(`${a.date}T${a.time}`).getTime();
                const dateB = new Date(`${b.date}T${b.time}`).getTime();
                if (sortDirection === 'asc') {
                    return dateA - dateB;
                } else {
                    return dateB - dateA;
                }
            });
    }, [reminders, searchTerm, dateFilter, sortDirection]);
    
    const handleSortToggle = () => {
        setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    };

    const handleDeleteClick = (id: string) => {
        setDeletingId(id);
    };

    const confirmDelete = () => {
        if (deletingId) {
            onDelete(deletingId);
            addToast({ message: 'Recordatorio eliminado', type: 'info'});
            setDeletingId(null);
        }
    };
    
    if (reminders.length === 0) {
        return (
            <div className="text-center py-16 px-4">
                <div className="mx-auto h-12 w-12 text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                </div>
                <h3 className="mt-2 text-xl font-semibold text-gray-900 dark:text-white">No hay recordatorios</h3>
                <p className="mt-1 text-base text-gray-500 dark:text-gray-400">¡Crea tu primer recordatorio para empezar!</p>
                <div className="mt-6">
                    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} type="button" className="inline-flex items-center rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
                        <PlusIcon className="-ml-0.5 mr-1.5 h-5 w-5" />
                        Crear Recordatorio
                    </button>
                </div>
            </div>
        );
    }


    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Mis Recordatorios</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <input type="text" placeholder="Buscar por título..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                <input type="date" value={dateFilter} onChange={e => setDateFilter(e.target.value)} className="w-full bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
            </div>
            <div className="flex justify-end mb-4">
                <button onClick={handleSortToggle} className="text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 flex items-center">
                    Ordenar por fecha: {sortDirection === 'asc' ? 'Ascendente' : 'Descendente'}
                    {sortDirection === 'asc' ? 
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg> :
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>
                    }
                </button>
            </div>
            <div className="space-y-4">
                {sortedAndFilteredReminders.length > 0 ? (
                    sortedAndFilteredReminders.map(reminder => (
                        <ReminderItem
                            key={reminder.id}
                            reminder={reminder}
                            onEdit={onEdit}
                            onDelete={handleDeleteClick}
                            onDuplicate={onDuplicate}
                            addToast={addToast}
                        />
                    ))
                ) : (
                    <p className="text-center text-gray-500 dark:text-gray-400 py-8">No se encontraron recordatorios con los filtros actuales.</p>
                )}
            </div>
            <Modal
                isOpen={!!deletingId}
                onClose={() => setDeletingId(null)}
                onConfirm={confirmDelete}
                title="Confirmar Eliminación"
                message="¿Estás seguro de que quieres eliminar este recordatorio? Esta acción no se puede deshacer."
            />
        </div>
    );
};

export default ReminderList;
