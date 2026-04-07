import React, { useState } from "react";
import { Plus, Trash2, CheckCircle2, Circle } from "lucide-react";

interface ToDoListProps {
  isOwner: boolean;
}

export default function ToDoList({ isOwner }: ToDoListProps) {
  const [todos, setTodos] = useState<{ id: string; text: string; completed: boolean }[]>([
    { id: "1", text: "Study Soil Science", completed: false },
    { id: "2", text: "Complete English Assignment", completed: true },
    { id: "3", text: "Review Chemistry Notes", completed: false },
  ]);
  const [newTodo, setNewTodo] = useState("");

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOwner || !newTodo.trim()) return;
    setTodos([...todos, { id: Date.now().toString(), text: newTodo, completed: false }]);
    setNewTodo("");
  };

  const toggleTodo = (id: string) => {
    if (!isOwner) return;
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const removeTodo = (id: string) => {
    if (!isOwner) return;
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div className="bg-card-dark dark:bg-slate-800 text-white rounded-2xl p-6 shadow-lg h-full flex flex-col transition-colors duration-300">
      <h2 className="text-3xl font-bold text-center mb-6 border-b border-white/20 pb-2">কাজ (To Do)</h2>
      
      <div className="flex-1 space-y-4 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
        {todos.map((todo) => (
          <div key={todo.id} className="flex items-center gap-3 group">
            <button 
              onClick={() => toggleTodo(todo.id)} 
              className={`shrink-0 ${!isOwner ? "cursor-default" : "cursor-pointer"}`}
              disabled={!isOwner}
            >
              {todo.completed ? (
                <CheckCircle2 className="text-green-300" size={24} />
              ) : (
                <Circle className="opacity-50" size={24} />
              )}
            </button>
            <span className={`text-xl flex-1 ${todo.completed ? "line-through opacity-50" : ""}`}>
              {todo.text}
            </span>
            {isOwner && (
              <button 
                onClick={() => removeTodo(todo.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity text-red-300 hover:text-red-400"
              >
                <Trash2 size={20} />
              </button>
            )}
          </div>
        ))}
        
        {/* Placeholder lines like in the image */}
        {Array.from({ length: Math.max(0, 5 - todos.length) }).map((_, i) => (
          <div key={`placeholder-${i}`} className="border-b border-white/20 h-8 opacity-30" />
        ))}
      </div>

      {isOwner && (
        <form onSubmit={addTodo} className="mt-6 flex gap-2">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a task..."
            className="bg-white/10 dark:bg-white/5 border border-white/20 rounded-lg px-3 py-2 flex-1 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
          <button 
            type="submit"
            className="bg-white dark:bg-slate-700 text-card-dark dark:text-white p-2 rounded-lg hover:bg-opacity-90 transition-all"
          >
            <Plus size={24} />
          </button>
        </form>
      )}
      
      {!isOwner && (
        <div className="mt-4 text-center text-sm opacity-40 italic">
          Read-only mode enabled
        </div>
      )}
    </div>
  );
}
