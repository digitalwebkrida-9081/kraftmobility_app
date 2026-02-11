import React, { createContext, useState, useEffect, useContext } from 'react';
import { Ticket } from '../types';

interface TicketContextType {
    tickets: Ticket[];
    addTicket: (ticket: Omit<Ticket, 'id' | 'status' | 'adminAction' | 'createdAt'>) => void;
}

const TicketContext = createContext<TicketContextType>({} as TicketContextType);

// Mock admin updating tickets
const ADMIN_DELAY = 5000;

export const TicketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [tickets, setTickets] = useState<Ticket[]>([]);

    // Simulation Effect
    useEffect(() => {
        const interval = setInterval(() => {
            setTickets(currentTickets => {
                let hasChanges = false;
                const updatedTickets = currentTickets.map(ticket => {
                    const now = Date.now();
                    const age = now - ticket.createdAt;

                    // Simple simulation logic: 
                    // > 5s: Open -> In Progress
                    // > 10s: In Progress -> Closed

                    if (ticket.status === 'Open' && age > ADMIN_DELAY) {
                        hasChanges = true;
                        return { ...ticket, status: 'In Progress' as const, adminAction: 'Admin is reviewing...' };
                    }
                    if (ticket.status === 'In Progress' && age > ADMIN_DELAY * 2) {
                        hasChanges = true;
                        return { ...ticket, status: 'Closed' as const, adminAction: 'Resolved by Admin.' };
                    }
                    return ticket;
                });

                return hasChanges ? updatedTickets : currentTickets;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const addTicket = (ticketData: Omit<Ticket, 'id' | 'status' | 'adminAction' | 'createdAt'>) => {
        const newTicket: Ticket = {
            ...ticketData,
            id: Math.random().toString(36).substr(2, 9),
            status: 'Open',
            adminAction: 'Pending',
            createdAt: Date.now(),
            photo: ticketData.photo,
        };
        setTickets(prev => [newTicket, ...prev]);
    };

    return (
        <TicketContext.Provider value={{ tickets, addTicket }}>
            {children}
        </TicketContext.Provider>
    );
};

export const useTickets = () => useContext(TicketContext);
