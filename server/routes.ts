import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertUserSchema,
  insertSpecialistSchema,
  insertChildSchema,
  insertAppointmentSchema,
  insertExerciseSchema,
  insertExerciseAssignmentSchema,
  insertMedicalReportSchema,
  insertMessageSchema,
  insertPaymentSchema,
  insertSubscriptionSchema,
} from "@shared/schema";
import bcrypt from "bcrypt";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // ============ Authentication ============
  
  // Register
  app.post("/api/auth/register", async (req, res) => {
    try {
      const data = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(data.email);
      if (existingUser) {
        return res.status(400).json({ error: "المستخدم موجود بالفعل" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(data.password, 10);
      
      // Create user
      const user = await storage.createUser({
        ...data,
        password: hashedPassword,
      });

      // If specialist, create specialist profile
      if (data.userType === "specialist" && req.body.specialistData) {
        const specialistData = insertSpecialistSchema.parse({
          ...req.body.specialistData,
          userId: user.id,
        });
        await storage.createSpecialist(specialistData);
      }

      // Remove password from response
      const { password, ...userWithoutPassword } = user;
      
      res.json({ user: userWithoutPassword });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(400).json({ error: "فشل التسجيل" });
    }
  });

  // Login
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = z.object({
        email: z.string().email(),
        password: z.string(),
      }).parse(req.body);

      // Find user
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ error: "البريد الإلكتروني أو كلمة المرور غير صحيحة" });
      }

      // Verify password
      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: "البريد الإلكتروني أو كلمة المرور غير صحيحة" });
      }

      // Get specialist profile if applicable
      let specialistProfile = null;
      if (user.userType === "specialist") {
        specialistProfile = await storage.getSpecialistByUserId(user.id);
      }

      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;
      
      res.json({ 
        user: userWithoutPassword,
        specialist: specialistProfile,
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(400).json({ error: "فشل تسجيل الدخول" });
    }
  });

  // Get current user
  app.get("/api/auth/me/:userId", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.userId);
      if (!user) {
        return res.status(404).json({ error: "المستخدم غير موجود" });
      }

      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(400).json({ error: "فشل جلب بيانات المستخدم" });
    }
  });

  // ============ Users ============
  
  app.patch("/api/users/:id", async (req, res) => {
    try {
      const updates = req.body;
      const user = await storage.updateUser(req.params.id, updates);
      if (!user) {
        return res.status(404).json({ error: "المستخدم غير موجود" });
      }
      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(400).json({ error: "فشل تحديث المستخدم" });
    }
  });

  // ============ Specialists ============
  
  app.get("/api/specialists", async (req, res) => {
    try {
      const specialists = await storage.getAllSpecialists();
      res.json(specialists);
    } catch (error) {
      res.status(400).json({ error: "فشل جلب قائمة الأخصائيين" });
    }
  });

  app.get("/api/specialists/:id", async (req, res) => {
    try {
      const specialist = await storage.getSpecialist(req.params.id);
      if (!specialist) {
        return res.status(404).json({ error: "الأخصائي غير موجود" });
      }
      res.json(specialist);
    } catch (error) {
      res.status(400).json({ error: "فشل جلب بيانات الأخصائي" });
    }
  });

  app.patch("/api/specialists/:id", async (req, res) => {
    try {
      const specialist = await storage.updateSpecialist(req.params.id, req.body);
      if (!specialist) {
        return res.status(404).json({ error: "الأخصائي غير موجود" });
      }
      res.json(specialist);
    } catch (error) {
      res.status(400).json({ error: "فشل تحديث بيانات الأخصائي" });
    }
  });

  // ============ Children ============
  
  app.get("/api/children/parent/:parentId", async (req, res) => {
    try {
      const children = await storage.getChildrenByParent(req.params.parentId);
      res.json(children);
    } catch (error) {
      res.status(400).json({ error: "فشل جلب قائمة الأطفال" });
    }
  });

  app.get("/api/children/:id", async (req, res) => {
    try {
      const child = await storage.getChild(req.params.id);
      if (!child) {
        return res.status(404).json({ error: "الطفل غير موجود" });
      }
      res.json(child);
    } catch (error) {
      res.status(400).json({ error: "فشل جلب بيانات الطفل" });
    }
  });

  app.post("/api/children", async (req, res) => {
    try {
      const data = insertChildSchema.parse(req.body);
      const child = await storage.createChild(data);
      res.json(child);
    } catch (error) {
      console.error("Create child error:", error);
      res.status(400).json({ error: "فشل إضافة الطفل" });
    }
  });

  app.patch("/api/children/:id", async (req, res) => {
    try {
      const child = await storage.updateChild(req.params.id, req.body);
      if (!child) {
        return res.status(404).json({ error: "الطفل غير موجود" });
      }
      res.json(child);
    } catch (error) {
      res.status(400).json({ error: "فشل تحديث بيانات الطفل" });
    }
  });

  // ============ Appointments ============
  
  app.get("/api/appointments/parent/:parentId", async (req, res) => {
    try {
      const appointments = await storage.getAppointmentsByParent(req.params.parentId);
      res.json(appointments);
    } catch (error) {
      res.status(400).json({ error: "فشل جلب المواعيد" });
    }
  });

  app.get("/api/appointments/specialist/:specialistId", async (req, res) => {
    try {
      const appointments = await storage.getAppointmentsBySpecialist(req.params.specialistId);
      res.json(appointments);
    } catch (error) {
      res.status(400).json({ error: "فشل جلب المواعيد" });
    }
  });

  app.get("/api/appointments/child/:childId", async (req, res) => {
    try {
      const appointments = await storage.getAppointmentsByChild(req.params.childId);
      res.json(appointments);
    } catch (error) {
      res.status(400).json({ error: "فشل جلب المواعيد" });
    }
  });

  app.post("/api/appointments", async (req, res) => {
    try {
      const data = insertAppointmentSchema.parse(req.body);
      const appointment = await storage.createAppointment(data);
      res.json(appointment);
    } catch (error) {
      console.error("Create appointment error:", error);
      res.status(400).json({ error: "فشل إنشاء الموعد" });
    }
  });

  app.patch("/api/appointments/:id", async (req, res) => {
    try {
      const appointment = await storage.updateAppointment(req.params.id, req.body);
      if (!appointment) {
        return res.status(404).json({ error: "الموعد غير موجود" });
      }
      res.json(appointment);
    } catch (error) {
      res.status(400).json({ error: "فشل تحديث الموعد" });
    }
  });

  app.delete("/api/appointments/:id", async (req, res) => {
    try {
      await storage.deleteAppointment(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(400).json({ error: "فشل حذف الموعد" });
    }
  });

  // ============ Exercises ============
  
  app.get("/api/exercises", async (req, res) => {
    try {
      const { category } = req.query;
      const exercises = category 
        ? await storage.getExercisesByCategory(category as string)
        : await storage.getAllExercises();
      res.json(exercises);
    } catch (error) {
      res.status(400).json({ error: "فشل جلب التمارين" });
    }
  });

  app.get("/api/exercises/:id", async (req, res) => {
    try {
      const exercise = await storage.getExercise(req.params.id);
      if (!exercise) {
        return res.status(404).json({ error: "التمرين غير موجود" });
      }
      res.json(exercise);
    } catch (error) {
      res.status(400).json({ error: "فشل جلب التمرين" });
    }
  });

  app.post("/api/exercises", async (req, res) => {
    try {
      const data = insertExerciseSchema.parse(req.body);
      const exercise = await storage.createExercise(data);
      res.json(exercise);
    } catch (error) {
      console.error("Create exercise error:", error);
      res.status(400).json({ error: "فشل إضافة التمرين" });
    }
  });

  app.patch("/api/exercises/:id", async (req, res) => {
    try {
      const exercise = await storage.updateExercise(req.params.id, req.body);
      if (!exercise) {
        return res.status(404).json({ error: "التمرين غير موجود" });
      }
      res.json(exercise);
    } catch (error) {
      res.status(400).json({ error: "فشل تحديث التمرين" });
    }
  });

  // ============ Exercise Assignments ============
  
  app.get("/api/exercise-assignments/child/:childId", async (req, res) => {
    try {
      const assignments = await storage.getExerciseAssignmentsByChild(req.params.childId);
      res.json(assignments);
    } catch (error) {
      res.status(400).json({ error: "فشل جلب التمارين المعينة" });
    }
  });

  app.post("/api/exercise-assignments", async (req, res) => {
    try {
      const data = insertExerciseAssignmentSchema.parse(req.body);
      const assignment = await storage.createExerciseAssignment(data);
      res.json(assignment);
    } catch (error) {
      console.error("Create exercise assignment error:", error);
      res.status(400).json({ error: "فشل تعيين التمرين" });
    }
  });

  app.patch("/api/exercise-assignments/:id", async (req, res) => {
    try {
      const assignment = await storage.updateExerciseAssignment(req.params.id, req.body);
      if (!assignment) {
        return res.status(404).json({ error: "التمرين المعين غير موجود" });
      }
      res.json(assignment);
    } catch (error) {
      res.status(400).json({ error: "فشل تحديث التمرين المعين" });
    }
  });

  // ============ Medical Reports ============
  
  app.get("/api/medical-reports/child/:childId", async (req, res) => {
    try {
      const reports = await storage.getMedicalReportsByChild(req.params.childId);
      res.json(reports);
    } catch (error) {
      res.status(400).json({ error: "فشل جلب التقارير الطبية" });
    }
  });

  app.get("/api/medical-reports/specialist/:specialistId", async (req, res) => {
    try {
      const reports = await storage.getMedicalReportsBySpecialist(req.params.specialistId);
      res.json(reports);
    } catch (error) {
      res.status(400).json({ error: "فشل جلب التقارير الطبية" });
    }
  });

  app.post("/api/medical-reports", async (req, res) => {
    try {
      const data = insertMedicalReportSchema.parse(req.body);
      const report = await storage.createMedicalReport(data);
      res.json(report);
    } catch (error) {
      console.error("Create medical report error:", error);
      res.status(400).json({ error: "فشل إنشاء التقرير الطبي" });
    }
  });

  // ============ Messages ============
  
  app.get("/api/messages/:user1Id/:user2Id", async (req, res) => {
    try {
      const messages = await storage.getMessagesBetweenUsers(
        req.params.user1Id,
        req.params.user2Id
      );
      res.json(messages);
    } catch (error) {
      res.status(400).json({ error: "فشل جلب الرسائل" });
    }
  });

  app.get("/api/messages/unread/:userId", async (req, res) => {
    try {
      const count = await storage.getUnreadMessagesCount(req.params.userId);
      res.json({ count });
    } catch (error) {
      res.status(400).json({ error: "فشل جلب عدد الرسائل غير المقروءة" });
    }
  });

  app.post("/api/messages", async (req, res) => {
    try {
      const data = insertMessageSchema.parse(req.body);
      const message = await storage.createMessage(data);
      res.json(message);
    } catch (error) {
      console.error("Create message error:", error);
      res.status(400).json({ error: "فشل إرسال الرسالة" });
    }
  });

  app.patch("/api/messages/:id/read", async (req, res) => {
    try {
      await storage.markMessageAsRead(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(400).json({ error: "فشل تحديث حالة الرسالة" });
    }
  });

  // ============ Payments ============
  
  app.get("/api/payments/user/:userId", async (req, res) => {
    try {
      const payments = await storage.getPaymentsByUser(req.params.userId);
      res.json(payments);
    } catch (error) {
      res.status(400).json({ error: "فشل جلب المدفوعات" });
    }
  });

  app.post("/api/payments", async (req, res) => {
    try {
      const data = insertPaymentSchema.parse(req.body);
      const payment = await storage.createPayment(data);
      res.json(payment);
    } catch (error) {
      console.error("Create payment error:", error);
      res.status(400).json({ error: "فشل إنشاء الدفع" });
    }
  });

  app.patch("/api/payments/:id", async (req, res) => {
    try {
      const payment = await storage.updatePayment(req.params.id, req.body);
      if (!payment) {
        return res.status(404).json({ error: "الدفع غير موجود" });
      }
      res.json(payment);
    } catch (error) {
      res.status(400).json({ error: "فشل تحديث الدفع" });
    }
  });

  // ============ Subscriptions ============
  
  app.get("/api/subscriptions/user/:userId", async (req, res) => {
    try {
      const subscriptions = await storage.getSubscriptionsByUser(req.params.userId);
      res.json(subscriptions);
    } catch (error) {
      res.status(400).json({ error: "فشل جلب الاشتراكات" });
    }
  });

  app.get("/api/subscriptions/active/:userId", async (req, res) => {
    try {
      const subscription = await storage.getActiveSubscriptionByUser(req.params.userId);
      res.json(subscription || null);
    } catch (error) {
      res.status(400).json({ error: "فشل جلب الاشتراك النشط" });
    }
  });

  app.post("/api/subscriptions", async (req, res) => {
    try {
      const data = insertSubscriptionSchema.parse(req.body);
      const subscription = await storage.createSubscription(data);
      res.json(subscription);
    } catch (error) {
      console.error("Create subscription error:", error);
      res.status(400).json({ error: "فشل إنشاء الاشتراك" });
    }
  });

  app.patch("/api/subscriptions/:id", async (req, res) => {
    try {
      const subscription = await storage.updateSubscription(req.params.id, req.body);
      if (!subscription) {
        return res.status(404).json({ error: "الاشتراك غير موجود" });
      }
      res.json(subscription);
    } catch (error) {
      res.status(400).json({ error: "فشل تحديث الاشتراك" });
    }
  });

  return httpServer;
}
