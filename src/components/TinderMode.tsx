import React, { useState, useRef } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import type { Task } from '../types';

interface TinderModeProps {
    tasks: Task[];
    onExit: () => void;
    onToggleTask: (id: number) => void;
    onToggleToday: (id: number) => void;
    setShowCelebration: (show: boolean) => void;
    setLastAction: (action: string | null) => void;
    lastAction: string | null;
    setTinderTasks: (tasks: Task[]) => void;
}

export function TinderMode({
    tasks,
    onExit,
    onToggleTask,
    onToggleToday,
    setShowCelebration,
    setLastAction,
    lastAction,
    setTinderTasks
}: TinderModeProps) {
    const [cardSwipeX, setCardSwipeX] = useState(0);
    const [cardSwipeY, setCardSwipeY] = useState(0);
    const [cardRotation, setCardRotation] = useState(0);
    const cardTouchStartX = useRef<number | null>(null);
    const cardTouchStartY = useRef<number | null>(null);

    const handleCardTouchStart = (e: React.TouchEvent) => {
        cardTouchStartX.current = e.touches[0].clientX;
        cardTouchStartY.current = e.touches[0].clientY;
    };

    const handleCardTouchMove = (e: React.TouchEvent) => {
        if (!cardTouchStartX.current || !cardTouchStartY.current) return;

        const deltaX = e.touches[0].clientX - cardTouchStartX.current;
        const deltaY = e.touches[0].clientY - cardTouchStartY.current;

        setCardSwipeX(deltaX);
        setCardSwipeY(deltaY);
        setCardRotation(deltaX / 10);
    };

    const handleCardTouchEnd = () => {
        const currentTask = tasks[0];

        if (Math.abs(cardSwipeX) > 100) {
            if (cardSwipeX > 0) {
                onToggleTask(currentTask.id);
                setShowCelebration(true);
                setTimeout(() => setShowCelebration(false), 1500);
                setLastAction('done');
            } else {
                if (currentTask.isToday) {
                    onToggleToday(currentTask.id);
                }
                setLastAction('postpone');
            }

            const remaining = tasks.slice(1);
            setTinderTasks(remaining);
            setCardSwipeX(0);
            setCardSwipeY(0);
            setCardRotation(0);

            setTimeout(() => setLastAction(null), 400);

            if (remaining.length === 0) {
                setTimeout(() => {
                    onExit();
                }, 1500);
            }

        } else if (cardSwipeY < -100) {
            const action = currentTask.isToday ? 'toInbox' : 'toToday';
            onToggleToday(currentTask.id);
            setLastAction(action);

            const remaining = tasks.slice(1);
            setTinderTasks(remaining);
            setCardSwipeX(0);
            setCardSwipeY(0);
            setCardRotation(0);

            setTimeout(() => setLastAction(null), 400);

            if (remaining.length === 0) {
                setTimeout(() => {
                    onExit();
                }, 1500);
            }

        } else {
            setCardSwipeX(0);
            setCardSwipeY(0);
            setCardRotation(0);
        }

        cardTouchStartX.current = null;
        cardTouchStartY.current = null;
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex flex-col items-center justify-center p-4">
            <button
                onClick={onExit}
                className="absolute top-4 left-4 p-2 text-gray-600 hover:text-gray-800 z-50"
            >
                <ArrowLeft size={24} />
            </button>

            <div className="absolute top-4 text-gray-500 text-sm">
                {tasks.length} {tasks.length === 1 ? 'задача' : 'задач'}
            </div>

            <div className="relative w-full max-w-md h-96">
                {tasks.length === 0 ? (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                            <div className="text-green-500 mb-3">
                                <Check size={56} className="mx-auto" />
                            </div>
                            <p className="text-gray-600 text-lg">Все разобрано</p>
                        </div>
                    </div>
                ) : (
                    <>
                        {/* Last card overlay */}
                        {tasks.length === 1 && (
                            <div
                                className="absolute inset-0"
                                style={{
                                    zIndex: 5,
                                    transform: 'scale(0.95)',
                                    opacity: 0.5,
                                    transition: 'transform 0.3s ease, opacity 0.3s ease'
                                }}
                            >
                                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl shadow-2xl p-8 h-full flex items-center justify-center border border-green-100">
                                    <div className="text-center">
                                        <div className="text-green-500 mb-2">
                                            <Check size={48} className="mx-auto" />
                                        </div>
                                        <p className="text-gray-600">Все разобрано</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Next card */}
                        {tasks.length >= 2 && (
                            <div
                                key={tasks[1].id}
                                className="absolute inset-0"
                                style={{
                                    zIndex: 5,
                                    transform: 'scale(0.95)',
                                    opacity: 0.5,
                                    transition: 'transform 0.3s ease, opacity 0.3s ease'
                                }}
                            >
                                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl shadow-2xl p-8 h-full flex items-center justify-center border border-blue-100">
                                    <p className="text-2xl text-gray-800 text-center">{tasks[1].text}</p>
                                </div>
                            </div>
                        )}

                        {/* Current card */}
                        <div
                            key={tasks[0].id}
                            className="absolute inset-0"
                            style={{ zIndex: 10 }}
                            onTouchStart={handleCardTouchStart}
                            onTouchMove={handleCardTouchMove}
                            onTouchEnd={handleCardTouchEnd}
                        >
                            <div
                                style={{
                                    transform: `translateX(${cardSwipeX}px) translateY(${cardSwipeY}px) rotate(${cardRotation}deg)`,
                                    transition: 'none'
                                }}
                                className="h-full"
                            >
                                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl shadow-2xl p-8 h-full flex items-center justify-center border border-blue-100">
                                    <p className="text-2xl text-gray-800 text-center">{tasks[0].text}</p>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>

            {lastAction && (
                <div className="absolute bottom-20 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full text-base text-gray-700 shadow-xl font-medium z-50">
                    {lastAction === 'done' && '✓ Выполнено'}
                    {lastAction === 'postpone' && '← Отложено'}
                    {lastAction === 'toToday' && '↑ В Сегодня'}
                    {lastAction === 'toInbox' && '↑ Во Входящие'}
                </div>
            )}
        </div>
    );
}
