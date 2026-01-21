export interface Task {
    id: number;
    text: string;
    completed: boolean;
    isToday: boolean;
    createdAt: string;
}

export type Tab = 'inbox' | 'today' | 'completed';
