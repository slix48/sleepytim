import { 
  type User, 
  type InsertUser,
  type SleepLog,
  type InsertSleepLog,
  type EnvironmentLog,
  type InsertEnvironmentLog,
  type MorningRoutineLog,
  type InsertMorningRoutineLog
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined>;

  // Sleep Logs
  getSleepLogs(userId: string, limit?: number): Promise<SleepLog[]>;
  getSleepLogByDate(userId: string, date: string): Promise<SleepLog | undefined>;
  createSleepLog(log: InsertSleepLog): Promise<SleepLog>;
  updateSleepLog(id: string, updates: Partial<InsertSleepLog>): Promise<SleepLog | undefined>;

  // Environment Logs
  getEnvironmentLogs(userId: string, limit?: number): Promise<EnvironmentLog[]>;
  getEnvironmentLogByDate(userId: string, date: string): Promise<EnvironmentLog | undefined>;
  createEnvironmentLog(log: InsertEnvironmentLog): Promise<EnvironmentLog>;

  // Morning Routine Logs
  getMorningRoutineLogs(userId: string, limit?: number): Promise<MorningRoutineLog[]>;
  getMorningRoutineLogByDate(userId: string, date: string): Promise<MorningRoutineLog | undefined>;
  createMorningRoutineLog(log: InsertMorningRoutineLog): Promise<MorningRoutineLog>;
  updateMorningRoutineLog(id: string, updates: Partial<InsertMorningRoutineLog>): Promise<MorningRoutineLog | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private sleepLogs: Map<string, SleepLog>;
  private environmentLogs: Map<string, EnvironmentLog>;
  private morningRoutineLogs: Map<string, MorningRoutineLog>;

  constructor() {
    this.users = new Map();
    this.sleepLogs = new Map();
    this.environmentLogs = new Map();
    this.morningRoutineLogs = new Map();
    
    // Create default user for demo
    this.initializeDefaultUser();
  }

  private async initializeDefaultUser() {
    const defaultUser: User = {
      id: "default-user",
      username: "sleepwell-user",
      wakeTime: "06:30",
      sleepDurationGoal: 8,
      smartAlarmEnabled: true,
      alarmSound: "gentle-waves",
      createdAt: new Date(),
    };
    this.users.set(defaultUser.id, defaultUser);

    // Add some sample sleep logs for the past week
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const sleepLog: SleepLog = {
        id: randomUUID(),
        userId: defaultUser.id,
        date: dateStr,
        bedtime: "22:30",
        wakeTime: "06:30",
        duration: 8,
        quality: Math.floor(Math.random() * 2) + 4, // 4-5 quality
        mood: ["good", "great", "energized"][Math.floor(Math.random() * 3)],
        notes: "",
        createdAt: new Date(),
      };
      this.sleepLogs.set(sleepLog.id, sleepLog);
    }
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      id,
      username: insertUser.username,
      wakeTime: insertUser.wakeTime || "06:30",
      sleepDurationGoal: insertUser.sleepDurationGoal || 8,
      smartAlarmEnabled: insertUser.smartAlarmEnabled || true,
      alarmSound: insertUser.alarmSound || "gentle-waves",
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Sleep Logs
  async getSleepLogs(userId: string, limit = 30): Promise<SleepLog[]> {
    return Array.from(this.sleepLogs.values())
      .filter(log => log.userId === userId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, limit);
  }

  async getSleepLogByDate(userId: string, date: string): Promise<SleepLog | undefined> {
    return Array.from(this.sleepLogs.values()).find(
      log => log.userId === userId && log.date === date
    );
  }

  async createSleepLog(insertLog: InsertSleepLog): Promise<SleepLog> {
    const id = randomUUID();
    const log: SleepLog = { 
      id,
      userId: insertLog.userId,
      date: insertLog.date,
      bedtime: insertLog.bedtime || null,
      wakeTime: insertLog.wakeTime || null,
      duration: insertLog.duration || null,
      quality: insertLog.quality,
      mood: insertLog.mood,
      notes: insertLog.notes || null,
      createdAt: new Date(),
    };
    this.sleepLogs.set(id, log);
    return log;
  }

  async updateSleepLog(id: string, updates: Partial<InsertSleepLog>): Promise<SleepLog | undefined> {
    const log = this.sleepLogs.get(id);
    if (!log) return undefined;
    
    const updatedLog = { ...log, ...updates };
    this.sleepLogs.set(id, updatedLog);
    return updatedLog;
  }

  // Environment Logs
  async getEnvironmentLogs(userId: string, limit = 30): Promise<EnvironmentLog[]> {
    return Array.from(this.environmentLogs.values())
      .filter(log => log.userId === userId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, limit);
  }

  async getEnvironmentLogByDate(userId: string, date: string): Promise<EnvironmentLog | undefined> {
    return Array.from(this.environmentLogs.values()).find(
      log => log.userId === userId && log.date === date
    );
  }

  async createEnvironmentLog(insertLog: InsertEnvironmentLog): Promise<EnvironmentLog> {
    const id = randomUUID();
    const log: EnvironmentLog = { 
      id,
      userId: insertLog.userId,
      date: insertLog.date,
      temperature: insertLog.temperature || null,
      humidity: insertLog.humidity || null,
      noiseLevel: insertLog.noiseLevel || null,
      lightLevel: insertLog.lightLevel || null,
      createdAt: new Date(),
    };
    this.environmentLogs.set(id, log);
    return log;
  }

  // Morning Routine Logs
  async getMorningRoutineLogs(userId: string, limit = 30): Promise<MorningRoutineLog[]> {
    return Array.from(this.morningRoutineLogs.values())
      .filter(log => log.userId === userId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, limit);
  }

  async getMorningRoutineLogByDate(userId: string, date: string): Promise<MorningRoutineLog | undefined> {
    return Array.from(this.morningRoutineLogs.values()).find(
      log => log.userId === userId && log.date === date
    );
  }

  async createMorningRoutineLog(insertLog: InsertMorningRoutineLog): Promise<MorningRoutineLog> {
    const id = randomUUID();
    const log: MorningRoutineLog = { 
      id,
      userId: insertLog.userId,
      date: insertLog.date,
      sunlightExposure: insertLog.sunlightExposure || false,
      hydration: insertLog.hydration || false,
      movement: insertLog.movement || false,
      mindfulness: insertLog.mindfulness || false,
      mood: insertLog.mood || null,
      createdAt: new Date(),
    };
    this.morningRoutineLogs.set(id, log);
    return log;
  }

  async updateMorningRoutineLog(id: string, updates: Partial<InsertMorningRoutineLog>): Promise<MorningRoutineLog | undefined> {
    const log = this.morningRoutineLogs.get(id);
    if (!log) return undefined;
    
    const updatedLog = { ...log, ...updates };
    this.morningRoutineLogs.set(id, updatedLog);
    return updatedLog;
  }
}

export const storage = new MemStorage();
