import { useState } from "react";
import { Target } from "lucide-react";

interface GoalsProps {
  isOwner: boolean;
}

export default function Goals({ isOwner }: GoalsProps) {
  const [goals, setGoals] = useState("Complete the soil science chapter by end of the week.");

  return (
    <div className="bg-white dark:bg-dark-card rounded-2xl p-6 shadow-lg text-text-blue dark:text-dark-text w-full transition-colors duration-300">
      <div className="flex items-center gap-3 mb-4">
        <Target className="text-text-blue dark:text-dark-text" size={28} />
        <h2 className="text-3xl font-bold">লক্ষ্য (Goals) :</h2>
      </div>
      <textarea
        value={goals}
        onChange={(e) => setGoals(e.target.value)}
        readOnly={!isOwner}
        placeholder={isOwner ? "What are your goals for today?" : ""}
        className={`w-full bg-transparent border-none focus:ring-0 text-2xl resize-none min-h-[80px] placeholder:text-text-blue/20 dark:placeholder:text-dark-text/20 custom-scrollbar ${!isOwner ? "cursor-default" : ""}`}
      />
      {!isOwner && (
        <div className="mt-2 text-right text-sm opacity-30 italic">
          Read-only mode
        </div>
      )}
    </div>
  );
}
