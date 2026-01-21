import { ThumbsUp } from 'lucide-react';

export function Celebration() {
    return (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-4 shadow-2xl z-50 animate-bounce">
            <div className="flex items-center gap-2 text-green-600">
                <ThumbsUp size={24} />
                <span className="font-medium">Выполнено</span>
            </div>
        </div>
    );
}
