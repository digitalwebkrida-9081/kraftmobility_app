export type AuthStatus = 'pending' | 'approved' | 'denied';

export interface User {
    name?: string;
    email: string;
    password?: string;
    phone?: string;
    status: AuthStatus;
}

export interface Ticket {
    id: string;
    subject: string;
    category: string;
    description: string;
    priority: 'Low' | 'Medium' | 'High';
    status: 'Open' | 'In Progress' | 'Closed';
    adminAction: string;
    createdAt: number;
    photo?: string;
}
