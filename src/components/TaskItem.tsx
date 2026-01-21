import React, { useRef, useState, useEffect } from 'react';
import { GripVertical, Check, Circle, Calendar, Trash2 } from 'lucide-react';
import type { Task, Tab } from '../types';

interface TaskItemProps {
    task: Task;
    activeTab: Tab;
    index: number;
    draggingIndex: number | null;
    editingId: number | null;
    editText: string;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
    onEditStart: (task: Task) => void;
    onEditSave: () => void;
    onEditCancel: () => void;
    setEditText: (text: string) => void;
    onToggleToday: (id: number) => void;
    onDragStart: (index: number) => void;
    onDragEnter: (index: number) => void;
    onDragEnd: () => void;
}

export function TaskItem({
    task,
    activeTab,
    index,
    draggingIndex,
    editingId,
    editText,
    onToggle,
    onDelete,
    onEditStart,
    onEditSave,
    onEditCancel,
    setEditText,
    onToggleToday,
    onDragStart,
    onDragEnter,
    onDragEnd
}: TaskItemProps) {
    const [swipeX, setSwipeX] = useState(0);
    const touchStartX = useRef<number | null>(null);
    const isSwiping = useRef(false);
    const editInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (editingId === task.id && editInputRef.current) {
            editInputRef.current.focus();
            editInputRef.current.select();
        }
    }, [editingId, task.id]);

    const handleTouchStart = (e: React.TouchEvent) => {
        if (editingId) return;
        touchStartX.current = e.touches[0].clientX;
        isSwiping.current = false;
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (editingId || !touchStartX.current) return;

        const currentX = e.touches[0].clientX;
        const diff = touchStartX.current - currentX;

        if (Math.abs(diff) > 10) {
            isSwiping.current = true;
            if (diff > 0 && diff < 100) {
                setSwipeX(diff);
            }
        }
    };

    const handleTouchEnd = () => {
        if (swipeX > 60) {
            onDelete(task.id);
        }
        touchStartX.current = null;
        setSwipeX(0);
        setTimeout(() => {
            isSwiping.current = false;
        }, 50);
    };

    const handleTaskClick = () => {
        if (!isSwiping.current && !task.completed) {
            onEditStart(task);
        }
    };

    const handleEditKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            onEditSave();
        } else if (e.key === 'Escape') {
            onEditCancel();
        }
    };

    const isDragging = draggingIndex === index;
    const isSwiped = swipeX > 0;

    return (
        <div className="relative overflow-hidden">
            <div
                draggable={!task.completed}
                onDragStart={() => onDragStart(index)}
                onDragEnter={() => onDragEnter(index)}
                onDragEnd={onDragEnd}
                onDragOver={(e) => e.preventDefault()}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                style={{
                    transform: isSwiped ? `translateX(-${swipeX}px)` : 'translateX(0)',
                    transition: isSwiped ? 'none' : 'transform 0.3s ease'
                }}
                className={`flex items-center gap-3 p-3 rounded-lg transition-all ${isDragging
                    ? 'bg-blue-50 shadow-lg scale-105 opacity-70'
                    : 'bg-white hover:bg-gray-50'
                    } group ${!task.completed ? 'cursor-move' : ''}`}
            >
                {!task.completed && (
                    <div className="text-gray-300 group-hover:text-gray-400">
                        <GripVertical size={20} />
                    </div>
                )}
                <button
                    onClick={() => onToggle(task.id)}
                    className={`flex-shrink-0 transition ${task.completed
                        ? 'text-green-600 hover:text-gray-400'
                        : 'text-gray-400 hover:text-blue-600'
                        }`}
                >
                    {task.completed ? <Check size={22} /> : <Circle size={22} />}
                </button>
                {editingId === task.id ? (
                    <input
                        ref={editInputRef}
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={handleEditKeyPress}
                        onBlur={onEditSave}
                        className="flex-1 px-2 py-1 border border-blue-500 rounded focus:outline-none"
                    />
                ) : (
                    <span
                        onClick={handleTaskClick}
                        className={`flex-1 ${task.completed ? 'text-gray-400 line-through' : 'text-gray-800 cursor-text hover:text-blue-600'}`}
                    >
                        {task.text}
                    </span>
                )}
                {!task.completed && activeTab === 'inbox' && (
                    <button
                        onClick={() => onToggleToday(task.id)}
                        className="text-gray-400 hover:text-blue-600 transition flex-shrink-0"
                        title="Добавить в Сегодня"
                    >
                        <Calendar size={18} />
                    </button>
                )}
                {!task.completed && activeTab === 'today' && (
                    <button
                        onClick={() => onToggleToday(task.id)}
                        className="text-blue-600 hover:text-gray-400 transition flex-shrink-0"
                        title="Убрать из Сегодня"
                    >
                        <Calendar size={18} />
                    </button>
                )}
            </div>
            {isSwiped && (
                <div className="absolute right-0 top-0 bottom-0 flex items-center justify-center bg-red-500 text-white px-6 rounded-r-lg">
                    <Trash2 size={20} />
                </div>
            )}
        </div>
    );
}
