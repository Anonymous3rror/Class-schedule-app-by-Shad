import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  addMonths, 
  subMonths 
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

export default function Calendar({ selectedDate, onDateSelect }: CalendarProps) {
  const currentMonth = startOfMonth(selectedDate);
  
  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(currentMonth)),
    end: endOfWeek(endOfMonth(currentMonth)),
  });

  const weekDays = ["S", "M", "T", "W", "T", "F", "S"];

  return (
    <div className="bg-white dark:bg-dark-card rounded-2xl p-4 shadow-lg text-text-blue dark:text-dark-text w-full max-w-xs transition-colors duration-300">
      <div className="flex items-center justify-between mb-4 px-2">
        <button 
          onClick={() => onDateSelect(subMonths(selectedDate, 1))}
          className="p-1 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-xl font-bold">
          {format(currentMonth, "MMMM yyyy")}
        </h2>
        <button 
          onClick={() => onDateSelect(addMonths(selectedDate, 1))}
          className="p-1 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day, idx) => (
          <div key={`${day}-${idx}`} className="text-center font-bold text-sm opacity-60">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, idx) => (
          <button
            key={idx}
            onClick={() => onDateSelect(day)}
            className={`
              h-8 flex items-center justify-center rounded-lg text-sm transition-all
              ${!isSameMonth(day, currentMonth) ? "opacity-20" : "opacity-100"}
              ${isSameDay(day, selectedDate) 
                ? "bg-text-blue dark:bg-slate-700 text-white font-bold" 
                : "hover:bg-gray-100 dark:hover:bg-white/10"}
            `}
          >
            {format(day, "d")}
          </button>
        ))}
      </div>
    </div>
  );
}
