export interface ClassInfo {
  subject: string;
  time: string;
}

export interface DaySchedule {
  day: string;
  classes: ClassInfo[];
}

export interface ScheduleData {
  [key: string]: ClassInfo[];
}
