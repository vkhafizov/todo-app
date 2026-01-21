import { useState, useRef, useEffect } from 'react';
import type { Task, Tab } from '../types';

export function useTodos() {
    const [tasks, setTasks] = useState<Task[]>(() => {
        try {
            const saved = localStorage.getItem('todo-tasks');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('todo-tasks', JSON.stringify(tasks));
    }, [tasks]);

    const [activeTab, setActiveTab] = useState<Tab>('inbox');
    const [newTask, setNewTask] = useState('');
    const [showCelebration, setShowCelebration] = useState(false);
    const [draggingIndex, setDraggingIndex] = useState<number | null>(null);

    // Tinder mode state
    const [tinderMode, setTinderMode] = useState(false);
    const [tinderTasks, setTinderTasks] = useState<Task[]>([]);
    const [lastAction, setLastAction] = useState<string | null>(null);

    // Refs for drag and drop
    const dragItem = useRef<number | null>(null);
    const dragOverItem = useRef<number | null>(null);

    const addTask = (text: string) => {
        if (text.trim()) {
            const task: Task = {
                id: Date.now(),
                text: text.trim(),
                completed: false,
                isToday: activeTab === 'today',
                createdAt: new Date().toISOString()
            };
            setTasks([...tasks, task]);
            setNewTask('');
            return true;
        }
        return false;
    };

    const toggleTask = (id: number) => {
        const task = tasks.find(t => t.id === id);
        if (task && !task.completed) {
            setShowCelebration(true);
            setTimeout(() => setShowCelebration(false), 1500);
        }

        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const toggleToday = (id: number) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, isToday: !task.isToday } : task
        ));
    };

    const deleteTask = (id: number) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    const editTask = (id: number, text: string) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, text: text.trim() } : task
        ));
    };

    // Drag and Drop Logic
    const handleDragStart = (index: number) => {
        dragItem.current = index;
        setDraggingIndex(index);
    };

    const handleDragEnter = (index: number) => {
        if (dragItem.current === index) return;

        dragOverItem.current = index;

        const newTasks = [...tasks];
        const draggedItem = newTasks[dragItem.current!];
        newTasks.splice(dragItem.current!, 1);
        newTasks.splice(index, 0, draggedItem);

        dragItem.current = index;
        setTasks(newTasks);
    };

    const handleDragEnd = () => {
        dragItem.current = null;
        dragOverItem.current = null;
        setDraggingIndex(null);
    };

    // Tinder Mode Logic
    const startTinderMode = () => {
        const tasksToShow = activeTab === 'today'
            ? tasks.filter(t => !t.completed && t.isToday)
            : tasks.filter(t => !t.completed && !t.isToday);

        if (tasksToShow.length === 0) return;

        setTinderTasks([...tasksToShow]);
        setTinderMode(true);
    };

    const exitTinderMode = () => {
        setTinderMode(false);
        setTinderTasks([]);
        setLastAction(null);
    };

    return {
        tasks,
        setTasks,
        activeTab,
        setActiveTab,
        newTask,
        setNewTask,
        addTask,
        toggleTask,
        toggleToday,
        deleteTask,
        editTask,
        showCelebration,
        setShowCelebration,
        draggingIndex,
        handleDragStart,
        handleDragEnter,
        handleDragEnd,
        tinderMode,
        tinderTasks,
        setTinderTasks,
        startTinderMode,
        exitTinderMode,
        lastAction,
        setLastAction
    };
}
