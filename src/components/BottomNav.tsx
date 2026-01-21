import type { Tab } from '../types';

interface BottomNavProps {
    activeTab: Tab;
    setActiveTab: (tab: Tab) => void;
    counts: {
        inbox: number;
        today: number;
        completed: number;
    };
}

export function BottomNav({ activeTab, setActiveTab, counts }: BottomNavProps) {
    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
            <div className="max-w-2xl mx-auto px-4 py-2">
                <div className="flex gap-2 justify-center">
                    <button
                        onClick={() => setActiveTab('inbox')}
                        className={`py-1.5 px-4 rounded text-sm transition ${activeTab === 'inbox'
                            ? 'text-blue-600 font-medium'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        Входящие {counts.inbox > 0 && `· ${counts.inbox}`}
                    </button>
                    <button
                        onClick={() => setActiveTab('today')}
                        className={`py-1.5 px-4 rounded text-sm transition ${activeTab === 'today'
                            ? 'text-blue-600 font-medium'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        Сегодня {counts.today > 0 && `· ${counts.today}`}
                    </button>
                    <button
                        onClick={() => setActiveTab('completed')}
                        className={`py-1.5 px-4 rounded text-sm transition ${activeTab === 'completed'
                            ? 'text-blue-600 font-medium'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        Выполнено {counts.completed > 0 && `· ${counts.completed}`}
                    </button>
                </div>
            </div>
        </div>
    );
}
