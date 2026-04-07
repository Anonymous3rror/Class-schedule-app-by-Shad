import { ClassInfo } from "../types";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface DayCardProps {
  day: string;
  classes: ClassInfo[];
  variant?: "light" | "dark";
  isSelected?: boolean;
}

export default function DayCard({ day, classes, variant = "light", isSelected = false }: DayCardProps) {
  const isLight = variant === "light";
  
  return (
    <div 
      className={cn(
        "rounded-2xl p-4 shadow-lg transition-all duration-300 transform",
        isLight 
          ? "bg-card-light dark:bg-dark-card text-text-blue dark:text-dark-text" 
          : "bg-card-dark dark:bg-slate-800 text-white",
        isSelected ? "ring-4 ring-yellow-400 scale-105 z-10" : "scale-100"
      )}
    >
      <h3 className={cn(
        "text-center text-xl font-bold mb-3 border-b pb-1",
        isLight ? "border-text-blue/20 dark:border-dark-text/20" : "border-white/20"
      )}>
        {day}
      </h3>
      <div className="space-y-2">
        {classes.length > 0 ? (
          classes.map((cls, idx) => (
            <div key={idx} className="flex items-center gap-2 text-lg">
              <div className={cn(
                "w-3 h-3 rounded-full",
                isLight ? "bg-text-blue dark:bg-dark-text" : "bg-white"
              )} />
              <span className="font-bold">{cls.subject}</span>
              <span className="opacity-80">={cls.time}</span>
            </div>
          ))
        ) : (
          <div className="py-4 text-center opacity-50 italic text-xl">
            No classes scheduled for today.
          </div>
        )}
      </div>
    </div>
  );
}
