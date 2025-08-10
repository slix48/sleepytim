import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertUserSchema, 
  insertSleepLogSchema,
  insertEnvironmentLogSchema,
  insertMorningRoutineLogSchema
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  const DEFAULT_USER_ID = "default-user";

  // User routes
  app.get("/api/user", async (req, res) => {
    try {
      const user = await storage.getUser(DEFAULT_USER_ID);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Failed to get user" });
    }
  });

  app.put("/api/user", async (req, res) => {
    try {
      console.log("User update request body:", req.body);
      const updates = insertUserSchema.partial().parse(req.body);
      const user = await storage.updateUser(DEFAULT_USER_ID, updates);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      console.error("User update error:", error);
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      res.status(400).json({ message: "Invalid user data", error: errorMessage });
    }
  });

  // Sleep log routes
  app.get("/api/sleep-logs", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
      const logs = await storage.getSleepLogs(DEFAULT_USER_ID, limit);
      res.json(logs);
    } catch (error) {
      res.status(500).json({ message: "Failed to get sleep logs" });
    }
  });

  app.get("/api/sleep-logs/:date", async (req, res) => {
    try {
      const { date } = req.params;
      const log = await storage.getSleepLogByDate(DEFAULT_USER_ID, date);
      if (!log) {
        return res.status(404).json({ message: "Sleep log not found" });
      }
      res.json(log);
    } catch (error) {
      res.status(500).json({ message: "Failed to get sleep log" });
    }
  });

  app.post("/api/sleep-logs", async (req, res) => {
    try {
      const logData = insertSleepLogSchema.parse({
        ...req.body,
        userId: DEFAULT_USER_ID,
      });
      const log = await storage.createSleepLog(logData);
      res.status(201).json(log);
    } catch (error) {
      res.status(400).json({ message: "Invalid sleep log data" });
    }
  });

  app.put("/api/sleep-logs/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = insertSleepLogSchema.partial().parse(req.body);
      const log = await storage.updateSleepLog(id, updates);
      if (!log) {
        return res.status(404).json({ message: "Sleep log not found" });
      }
      res.json(log);
    } catch (error) {
      res.status(400).json({ message: "Invalid sleep log data" });
    }
  });

  // Environment log routes
  app.get("/api/environment-logs", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
      const logs = await storage.getEnvironmentLogs(DEFAULT_USER_ID, limit);
      res.json(logs);
    } catch (error) {
      res.status(500).json({ message: "Failed to get environment logs" });
    }
  });

  app.post("/api/environment-logs", async (req, res) => {
    try {
      const logData = insertEnvironmentLogSchema.parse({
        ...req.body,
        userId: DEFAULT_USER_ID,
      });
      const log = await storage.createEnvironmentLog(logData);
      res.status(201).json(log);
    } catch (error) {
      res.status(400).json({ message: "Invalid environment log data" });
    }
  });

  // Morning routine log routes
  app.get("/api/morning-routine-logs", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
      const logs = await storage.getMorningRoutineLogs(DEFAULT_USER_ID, limit);
      res.json(logs);
    } catch (error) {
      res.status(500).json({ message: "Failed to get morning routine logs" });
    }
  });

  app.get("/api/morning-routine-logs/:date", async (req, res) => {
    try {
      const { date } = req.params;
      const log = await storage.getMorningRoutineLogByDate(DEFAULT_USER_ID, date);
      if (!log) {
        return res.status(404).json({ message: "Morning routine log not found" });
      }
      res.json(log);
    } catch (error) {
      res.status(500).json({ message: "Failed to get morning routine log" });
    }
  });

  app.post("/api/morning-routine-logs", async (req, res) => {
    try {
      const logData = insertMorningRoutineLogSchema.parse({
        ...req.body,
        userId: DEFAULT_USER_ID,
      });
      const log = await storage.createMorningRoutineLog(logData);
      res.status(201).json(log);
    } catch (error) {
      res.status(400).json({ message: "Invalid morning routine log data" });
    }
  });

  app.put("/api/morning-routine-logs/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = insertMorningRoutineLogSchema.partial().parse(req.body);
      const log = await storage.updateMorningRoutineLog(id, updates);
      if (!log) {
        return res.status(404).json({ message: "Morning routine log not found" });
      }
      res.json(log);
    } catch (error) {
      res.status(400).json({ message: "Invalid morning routine log data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
