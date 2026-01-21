import { useState } from 'react';
import { Plus, Zap, Circle } from 'lucide-react';
import { useTodos } from './hooks/useTodos';
import type { Task } from './types';
import { Celebration } from './components/Celebration';
import { TaskItem } from './components/TaskItem';
import { TinderMode } from './components/TinderMode';
import { BottomNav } from './components/BottomNav';
import { InputArea } from './components/InputArea';

export default function App() {
  const {
    tasks,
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
  } = useTodos();

  const [showInput, setShowInput] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState('');

  const inboxTasks = tasks.filter(t => !t.completed && !t.isToday);
  const todayTasks = tasks.filter(t => !t.completed && t.isToday);
  const completedTasks = tasks.filter(t => t.completed);

  let displayTasks: Task[] = [];
  if (activeTab === 'inbox') displayTasks = inboxTasks;
  else if (activeTab === 'today') displayTasks = todayTasks;
  else displayTasks = completedTasks;

  const handleEditStart = (task: Task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  const handleEditSave = () => {
    if (editingId && editText.trim()) {
      editTask(editingId, editText);
      setEditingId(null);
      setEditText('');
    }
  };

  const handleEditCancel = () => {
    setEditingId(null);
    setEditText('');
  };

  const handleAddTask = () => {
    if (addTask(newTask)) {
      // Task added successfully
      // We might want to keep input open or focus back, but original closed/cleared logic is in hook/component
    }
  };

  if (tinderMode) {
    return (
      <TinderMode
        tasks={tinderTasks}
        onExit={exitTinderMode}
        onToggleTask={toggleTask}
        onToggleToday={toggleToday}
        setShowCelebration={setShowCelebration}
        setLastAction={setLastAction}
        lastAction={lastAction}
        setTinderTasks={setTinderTasks}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      {showCelebration && <Celebration />}

      <div className="flex-1 overflow-auto p-4 pb-20">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-sm font-medium text-gray-500 mb-4">
            {activeTab === 'inbox' && 'Входящие'}
            {activeTab === 'today' && 'Сегодня'}
            {activeTab === 'completed' && 'Выполнено'}
          </h2>

          {displayTasks.length === 0 && (
            <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
              <div className="text-gray-300 mb-3">
                <Circle size={48} className="mx-auto" />
              </div>
              <p className="text-gray-400">
                {activeTab === 'inbox' && 'Нет задач во входящих'}
                {activeTab === 'today' && 'Нет задач на сегодня'}
                {activeTab === 'completed' && 'Нет выполненных задач'}
              </p>
            </div>
          )}

          {displayTasks.length > 0 && (
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <div className="space-y-2">
                {displayTasks.map((task) => {
                  const actualIndex = tasks.indexOf(task);
                  return (
                    <TaskItem
                      key={task.id}
                      task={task}
                      activeTab={activeTab}
                      index={actualIndex}
                      draggingIndex={draggingIndex}
                      editingId={editingId}
                      editText={editText}
                      onToggle={toggleTask}
                      onDelete={deleteTask}
                      onEditStart={handleEditStart}
                      onEditSave={handleEditSave}
                      onEditCancel={handleEditCancel}
                      setEditText={setEditText}
                      onToggleToday={toggleToday}
                      onDragStart={handleDragStart}
                      onDragEnter={handleDragEnter}
                      onDragEnd={handleDragEnd}
                    />
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <InputArea
        showInput={showInput}
        setShowInput={setShowInput}
        newTask={newTask}
        setNewTask={setNewTask}
        onAddTask={handleAddTask}
      />

      {!showInput && activeTab !== 'completed' && displayTasks.length > 0 && (
        <button
          onClick={startTinderMode}
          className="fixed bottom-16 left-8 bg-purple-600 text-white p-4 rounded-full shadow-xl hover:bg-purple-700 transition z-40"
          title="Режим выполнения"
        >
          <Zap size={28} />
        </button>
      )}

      {!showInput && (
        <button
          onClick={() => setShowInput(true)}
          className="fixed bottom-16 right-8 bg-blue-600 text-white p-4 rounded-full shadow-xl hover:bg-blue-700 transition z-40"
        >
          <Plus size={28} />
        </button>
      )}

      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        counts={{
          inbox: inboxTasks.length,
          today: todayTasks.length,
          completed: completedTasks.length
        }}
      />
    </div>
  );
}
