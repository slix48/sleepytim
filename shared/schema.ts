import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  wakeTime: text("wake_time").notNull().default("06:30"),
  sleepDurationGoal: real("sleep_duration_goal").notNull().default(8),
  smartAlarmEnabled: boolean("smart_alarm_enabled").notNull().default(true),
  alarmSound: text("alarm_sound").notNull().default("gentle-waves"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const sleepLogs = pgTable("sleep_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  date: text("date").notNull(), // YYYY-MM-DD format
  bedtime: text("bedtime"), // HH:MM format
  wakeTime: text("wake_time"), // HH:MM format
  duration: real("duration"), // hours
  quality: integer("quality").notNull(), // 1-5 scale
  mood: text("mood").notNull(), // tired, okay, good, great, energized
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const environmentLogs = pgTable("environment_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  date: text("date").notNull(),
  temperature: real("temperature"), // Fahrenheit
  humidity: real("humidity"), // percentage
  noiseLevel: real("noise_level"), // decibels
  lightLevel: text("light_level"), // low, medium, high
  createdAt: timestamp("created_at").defaultNow(),
});

export const morningRoutineLogs = pgTable("morning_routine_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  date: text("date").notNull(),
  sunlightExposure: boolean("sunlight_exposure").notNull().default(false),
  hydration: boolean("hydration").notNull().default(false),
  movement: boolean("movement").notNull().default(false),
  mindfulness: boolean("mindfulness").notNull().default(false),
  mood: text("mood"), // tired, okay, good, great, energized
  createdAt: timestamp("created_at").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertSleepLogSchema = createInsertSchema(sleepLogs).omit({
  id: true,
  createdAt: true,
});

export const insertEnvironmentLogSchema = createInsertSchema(environmentLogs).omit({
  id: true,
  createdAt: true,
});

export const insertMorningRoutineLogSchema = createInsertSchema(morningRoutineLogs).omit({
  id: true,
  createdAt: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type SleepLog = typeof sleepLogs.$inferSelect;
export type InsertSleepLog = z.infer<typeof insertSleepLogSchema>;
export type EnvironmentLog = typeof environmentLogs.$inferSelect;
export type InsertEnvironmentLog = z.infer<typeof insertEnvironmentLogSchema>;
export type MorningRoutineLog = typeof morningRoutineLogs.$inferSelect;
export type InsertMorningRoutineLog = z.infer<typeof insertMorningRoutineLogSchema>;
