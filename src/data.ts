import { ScheduleData } from "./types";

export const SCHEDULE_DATA: ScheduleData = {
  Sunday: [
    { subject: "SOIL", time: "10:30-11:15" },
    { subject: "ENG", time: "11:45-12:30" },
  ],
  Monday: [
    { subject: "BOT", time: "11:00" },
    { subject: "ENG", time: "11:30-12:15" },
    { subject: "CHEM", time: "12:30-02:00" },
  ],
  Tuesday: [
    { subject: "MATH", time: "11:45-12:30" },
  ],
  Wednesday: [
    { subject: "BOT", time: "11:45-12:30" },
    { subject: "ENG", time: "11:00-12:15" },
  ],
  Thursday: [
    { subject: "CHEM", time: "01:00-02:00" },
  ],
  Friday: [], // ছুটির দিন
  Saturday: [
    { subject: "BOT", time: "11:45-12:30" },
  ],
};
