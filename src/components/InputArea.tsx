import { useRef, useEffect } from 'react';
import { Plus } from 'lucide-react';

interface InputAreaProps {
    showInput: boolean;
    setShowInput: (show: boolean) => void;
    newTask: string;
    setNewTask: (text: string) => void;
    onAddTask: () => void;
}

export function InputArea({ showInput, setShowInput, newTask, setNewTask, onAddTask }: InputAreaProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const inputContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (showInput && inputRef.current) {
            inputRef.current.focus();
        }
    }, [showInput]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (inputContainerRef.current && !inputContainerRef.current.contains(event.target as Node)) {
                setShowInput(false);
                setNewTask('');
            }
        };

        if (showInput) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showInput, setShowInput, setNewTask]);

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            onAddTask();
        } else if (e.key === 'Escape') {
            setShowInput(false);
            setNewTask('');
        }
    };

    if (!showInput) return null;

    return (
        <div className="fixed bottom-16 right-4 left-4 z-40">
            <div ref={inputContainerRef} className="max-w-2xl mx-auto">
                <div className="flex gap-2 bg-white rounded-lg shadow-2xl p-2">
                    <input
                        ref={inputRef}
                        type="text"
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        onKeyDown={handleKeyPress}
                        placeholder="Новая задача"
                        className="flex-1 px-4 py-3 border-0 focus:outline-none"
                    />
                    <button
                        onClick={onAddTask}
                        className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
                    >
                        <Plus size={24} />
                    </button>
                </div>
            </div>
        </div>
    );
}
