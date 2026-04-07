/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { format } from "date-fns";
import Calendar from "./components/Calendar";
import DayCard from "./components/DayCard";
import ToDoList from "./components/ToDoList";
import Goals from "./components/Goals";
import ThemeToggle from "./components/ThemeToggle";
import { SCHEDULE_DATA } from "./data";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  // --- OWNER SETTINGS ---
  // Change this to 'false' if you want to share the link as read-only.
  // Change this to 'true' when you want to add/delete tasks.
  const IS_OWNER = true; 
  // ----------------------

  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const selectedDayName = format(selectedDate, "EEEE");

  const days = [
    { name: "Sunday", bn: "রবিবার", variant: "light" },
    { name: "Monday", bn: "সোমবার", variant: "dark" },
    { name: "Tuesday", bn: "মঙ্গলবার", variant: "dark" },
    { name: "Wednesday", bn: "বুধবার", variant: "light" },
    { name: "Thursday", bn: "বৃহস্পতিবার", variant: "light" },
    { name: "Friday", bn: "শুক্রবার", variant: "light" },
    { name: "Saturday", bn: "শনিবার", variant: "dark" },
  ] as const;

  const selectedDay = days.find(d => d.name === selectedDayName);

  return (
    <div className="min-h-screen p-4 md:p-8 flex items-center justify-center doodle-bg transition-colors duration-500">
      <ThemeToggle isDark={isDark} toggle={() => setIsDark(!isDark)} />
      
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 relative">
        
        {/* Calendar Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="md:col-span-1 flex flex-col gap-6"
        >
          <Calendar selectedDate={selectedDate} onDateSelect={setSelectedDate} />
          
          <div className="hidden lg:block h-full">
            <ToDoList isOwner={IS_OWNER} />
          </div>
        </motion.div>

        {/* Schedule Section - Only shows selected day */}
        <div className="md:col-span-2 lg:col-span-3 flex flex-col gap-6">
          <AnimatePresence mode="wait">
            {selectedDay && (
              <motion.div
                key={selectedDay.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <DayCard 
                  day={`${selectedDay.bn} (${selectedDay.name})`} 
                  classes={SCHEDULE_DATA[selectedDay.name] || []} 
                  variant={selectedDay.variant}
                  isSelected={true}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Goals Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full"
          >
            <Goals isOwner={IS_OWNER} />
          </motion.div>
        </div>

        {/* Mobile ToDoList (shown at bottom on mobile) */}
        <div className="lg:hidden col-span-full">
          <ToDoList isOwner={IS_OWNER} />
        </div>

      </div>
    </div>
  );
}
