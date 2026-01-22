// Storage implementation following blueprint:javascript_database
import {
  users,
  specialists,
  children,
  appointments,
  exercises,
  exerciseAssignments,
  medicalReports,
  messages,
  payments,
  subscriptions,
  type User,
  type InsertUser,
  type Specialist,
  type InsertSpecialist,
  type Child,
  type InsertChild,
  type Appointment,
  type InsertAppointment,
  type Exercise,
  type InsertExercise,
  type ExerciseAssignment,
  type InsertExerciseAssignment,
  type MedicalReport,
  type InsertMedicalReport,
  type Message,
  type InsertMessage,
  type Payment,
  type InsertPayment,
  type Subscription,
  type InsertSubscription,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, gte, lte } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<InsertUser>): Promise<User | undefined>;

  // Specialists
  getSpecialist(id: string): Promise<Specialist | undefined>;
  getSpecialistByUserId(userId: string): Promise<Specialist | undefined>;
  getAllSpecialists(): Promise<Specialist[]>;
  createSpecialist(specialist: InsertSpecialist): Promise<Specialist>;
  updateSpecialist(id: string, specialist: Partial<InsertSpecialist>): Promise<Specialist | undefined>;

  // Children
  getChild(id: string): Promise<Child | undefined>;
  getChildrenByParent(parentId: string): Promise<Child[]>;
  createChild(child: InsertChild): Promise<Child>;
  updateChild(id: string, child: Partial<InsertChild>): Promise<Child | undefined>;

  // Appointments
  getAppointment(id: string): Promise<Appointment | undefined>;
  getAppointmentsByParent(parentId: string): Promise<Appointment[]>;
  getAppointmentsBySpecialist(specialistId: string): Promise<Appointment[]>;
  getAppointmentsByChild(childId: string): Promise<Appointment[]>;
  createAppointment(appointment: InsertAppointment): Promise<Appointment>;
  updateAppointment(id: string, appointment: Partial<InsertAppointment>): Promise<Appointment | undefined>;
  deleteAppointment(id: string): Promise<void>;

  // Exercises
  getExercise(id: string): Promise<Exercise | undefined>;
  getAllExercises(): Promise<Exercise[]>;
  getExercisesByCategory(category: string): Promise<Exercise[]>;
  createExercise(exercise: InsertExercise): Promise<Exercise>;
  updateExercise(id: string, exercise: Partial<InsertExercise>): Promise<Exercise | undefined>;

  // Exercise Assignments
  getExerciseAssignment(id: string): Promise<ExerciseAssignment | undefined>;
  getExerciseAssignmentsByChild(childId: string): Promise<ExerciseAssignment[]>;
  createExerciseAssignment(assignment: InsertExerciseAssignment): Promise<ExerciseAssignment>;
  updateExerciseAssignment(id: string, assignment: Partial<InsertExerciseAssignment>): Promise<ExerciseAssignment | undefined>;

  // Medical Reports
  getMedicalReport(id: string): Promise<MedicalReport | undefined>;
  getMedicalReportsByChild(childId: string): Promise<MedicalReport[]>;
  getMedicalReportsBySpecialist(specialistId: string): Promise<MedicalReport[]>;
  createMedicalReport(report: InsertMedicalReport): Promise<MedicalReport>;

  // Messages
  getMessage(id: string): Promise<Message | undefined>;
  getMessagesBetweenUsers(user1Id: string, user2Id: string): Promise<Message[]>;
  getUnreadMessagesCount(userId: string): Promise<number>;
  createMessage(message: InsertMessage): Promise<Message>;
  markMessageAsRead(id: string): Promise<void>;

  // Payments
  getPayment(id: string): Promise<Payment | undefined>;
  getPaymentsByUser(userId: string): Promise<Payment[]>;
  createPayment(payment: InsertPayment): Promise<Payment>;
  updatePayment(id: string, payment: Partial<InsertPayment>): Promise<Payment | undefined>;

  // Subscriptions
  getSubscription(id: string): Promise<Subscription | undefined>;
  getActiveSubscriptionByUser(userId: string): Promise<Subscription | undefined>;
  getSubscriptionsByUser(userId: string): Promise<Subscription[]>;
  createSubscription(subscription: InsertSubscription): Promise<Subscription>;
  updateSubscription(id: string, subscription: Partial<InsertSubscription>): Promise<Subscription | undefined>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUser(id: string, insertUser: Partial<InsertUser>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ ...insertUser, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  // Specialists
  async getSpecialist(id: string): Promise<Specialist | undefined> {
    const [specialist] = await db.select().from(specialists).where(eq(specialists.id, id));
    return specialist || undefined;
  }

  async getSpecialistByUserId(userId: string): Promise<Specialist | undefined> {
    const [specialist] = await db.select().from(specialists).where(eq(specialists.userId, userId));
    return specialist || undefined;
  }

  async getAllSpecialists(): Promise<Specialist[]> {
    return await db.select().from(specialists).orderBy(desc(specialists.rating));
  }

  async createSpecialist(insertSpecialist: InsertSpecialist): Promise<Specialist> {
    const [specialist] = await db.insert(specialists).values(insertSpecialist).returning();
    return specialist;
  }

  async updateSpecialist(id: string, insertSpecialist: Partial<InsertSpecialist>): Promise<Specialist | undefined> {
    const [specialist] = await db
      .update(specialists)
      .set(insertSpecialist)
      .where(eq(specialists.id, id))
      .returning();
    return specialist || undefined;
  }

  // Children
  async getChild(id: string): Promise<Child | undefined> {
    const [child] = await db.select().from(children).where(eq(children.id, id));
    return child || undefined;
  }

  async getChildrenByParent(parentId: string): Promise<Child[]> {
    return await db.select().from(children).where(eq(children.parentId, parentId));
  }

  async createChild(insertChild: InsertChild): Promise<Child> {
    const [child] = await db.insert(children).values(insertChild).returning();
    return child;
  }

  async updateChild(id: string, insertChild: Partial<InsertChild>): Promise<Child | undefined> {
    const [child] = await db
      .update(children)
      .set(insertChild)
      .where(eq(children.id, id))
      .returning();
    return child || undefined;
  }

  // Appointments
  async getAppointment(id: string): Promise<Appointment | undefined> {
    const [appointment] = await db.select().from(appointments).where(eq(appointments.id, id));
    return appointment || undefined;
  }

  async getAppointmentsByParent(parentId: string): Promise<Appointment[]> {
    return await db
      .select()
      .from(appointments)
      .where(eq(appointments.parentId, parentId))
      .orderBy(desc(appointments.scheduledDate));
  }

  async getAppointmentsBySpecialist(specialistId: string): Promise<Appointment[]> {
    return await db
      .select()
      .from(appointments)
      .where(eq(appointments.specialistId, specialistId))
      .orderBy(desc(appointments.scheduledDate));
  }

  async getAppointmentsByChild(childId: string): Promise<Appointment[]> {
    return await db
      .select()
      .from(appointments)
      .where(eq(appointments.childId, childId))
      .orderBy(desc(appointments.scheduledDate));
  }

  async createAppointment(insertAppointment: InsertAppointment): Promise<Appointment> {
    const [appointment] = await db.insert(appointments).values(insertAppointment).returning();
    return appointment;
  }

  async updateAppointment(id: string, insertAppointment: Partial<InsertAppointment>): Promise<Appointment | undefined> {
    const [appointment] = await db
      .update(appointments)
      .set(insertAppointment)
      .where(eq(appointments.id, id))
      .returning();
    return appointment || undefined;
  }

  async deleteAppointment(id: string): Promise<void> {
    await db.delete(appointments).where(eq(appointments.id, id));
  }

  // Exercises
  async getExercise(id: string): Promise<Exercise | undefined> {
    const [exercise] = await db.select().from(exercises).where(eq(exercises.id, id));
    return exercise || undefined;
  }

  async getAllExercises(): Promise<Exercise[]> {
    return await db.select().from(exercises).where(eq(exercises.isPublic, true));
  }

  async getExercisesByCategory(category: string): Promise<Exercise[]> {
    return await db
      .select()
      .from(exercises)
      .where(and(eq(exercises.category, category), eq(exercises.isPublic, true)));
  }

  async createExercise(insertExercise: InsertExercise): Promise<Exercise> {
    const [exercise] = await db.insert(exercises).values(insertExercise).returning();
    return exercise;
  }

  async updateExercise(id: string, insertExercise: Partial<InsertExercise>): Promise<Exercise | undefined> {
    const [exercise] = await db
      .update(exercises)
      .set(insertExercise)
      .where(eq(exercises.id, id))
      .returning();
    return exercise || undefined;
  }

  // Exercise Assignments
  async getExerciseAssignment(id: string): Promise<ExerciseAssignment | undefined> {
    const [assignment] = await db.select().from(exerciseAssignments).where(eq(exerciseAssignments.id, id));
    return assignment || undefined;
  }

  async getExerciseAssignmentsByChild(childId: string): Promise<ExerciseAssignment[]> {
    return await db
      .select()
      .from(exerciseAssignments)
      .where(eq(exerciseAssignments.childId, childId))
      .orderBy(desc(exerciseAssignments.createdAt));
  }

  async createExerciseAssignment(insertAssignment: InsertExerciseAssignment): Promise<ExerciseAssignment> {
    const [assignment] = await db.insert(exerciseAssignments).values(insertAssignment).returning();
    return assignment;
  }

  async updateExerciseAssignment(id: string, insertAssignment: Partial<InsertExerciseAssignment>): Promise<ExerciseAssignment | undefined> {
    const [assignment] = await db
      .update(exerciseAssignments)
      .set(insertAssignment)
      .where(eq(exerciseAssignments.id, id))
      .returning();
    return assignment || undefined;
  }

  // Medical Reports
  async getMedicalReport(id: string): Promise<MedicalReport | undefined> {
    const [report] = await db.select().from(medicalReports).where(eq(medicalReports.id, id));
    return report || undefined;
  }

  async getMedicalReportsByChild(childId: string): Promise<MedicalReport[]> {
    return await db
      .select()
      .from(medicalReports)
      .where(eq(medicalReports.childId, childId))
      .orderBy(desc(medicalReports.createdAt));
  }

  async getMedicalReportsBySpecialist(specialistId: string): Promise<MedicalReport[]> {
    return await db
      .select()
      .from(medicalReports)
      .where(eq(medicalReports.specialistId, specialistId))
      .orderBy(desc(medicalReports.createdAt));
  }

  async createMedicalReport(insertReport: InsertMedicalReport): Promise<MedicalReport> {
    const [report] = await db.insert(medicalReports).values(insertReport).returning();
    return report;
  }

  // Messages
  async getMessage(id: string): Promise<Message | undefined> {
    const [message] = await db.select().from(messages).where(eq(messages.id, id));
    return message || undefined;
  }

  async getMessagesBetweenUsers(user1Id: string, user2Id: string): Promise<Message[]> {
    return await db
      .select()
      .from(messages)
      .where(
        and(
          eq(messages.senderId, user1Id),
          eq(messages.receiverId, user2Id)
        )
      )
      .orderBy(desc(messages.createdAt));
  }

  async getUnreadMessagesCount(userId: string): Promise<number> {
    const result = await db
      .select()
      .from(messages)
      .where(and(eq(messages.receiverId, userId), eq(messages.isRead, false)));
    return result.length;
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const [message] = await db.insert(messages).values(insertMessage).returning();
    return message;
  }

  async markMessageAsRead(id: string): Promise<void> {
    await db.update(messages).set({ isRead: true }).where(eq(messages.id, id));
  }

  // Payments
  async getPayment(id: string): Promise<Payment | undefined> {
    const [payment] = await db.select().from(payments).where(eq(payments.id, id));
    return payment || undefined;
  }

  async getPaymentsByUser(userId: string): Promise<Payment[]> {
    return await db
      .select()
      .from(payments)
      .where(eq(payments.userId, userId))
      .orderBy(desc(payments.createdAt));
  }

  async createPayment(insertPayment: InsertPayment): Promise<Payment> {
    const [payment] = await db.insert(payments).values(insertPayment).returning();
    return payment;
  }

  async updatePayment(id: string, insertPayment: Partial<InsertPayment>): Promise<Payment | undefined> {
    const [payment] = await db
      .update(payments)
      .set(insertPayment)
      .where(eq(payments.id, id))
      .returning();
    return payment || undefined;
  }

  // Subscriptions
  async getSubscription(id: string): Promise<Subscription | undefined> {
    const [subscription] = await db.select().from(subscriptions).where(eq(subscriptions.id, id));
    return subscription || undefined;
  }

  async getActiveSubscriptionByUser(userId: string): Promise<Subscription | undefined> {
    const [subscription] = await db
      .select()
      .from(subscriptions)
      .where(and(eq(subscriptions.userId, userId), eq(subscriptions.isActive, true)))
      .orderBy(desc(subscriptions.endDate))
      .limit(1);
    return subscription || undefined;
  }

  async getSubscriptionsByUser(userId: string): Promise<Subscription[]> {
    return await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, userId))
      .orderBy(desc(subscriptions.createdAt));
  }

  async createSubscription(insertSubscription: InsertSubscription): Promise<Subscription> {
    const [subscription] = await db.insert(subscriptions).values(insertSubscription).returning();
    return subscription;
  }

  async updateSubscription(id: string, insertSubscription: Partial<InsertSubscription>): Promise<Subscription | undefined> {
    const [subscription] = await db
      .update(subscriptions)
      .set(insertSubscription)
      .where(eq(subscriptions.id, id))
      .returning();
    return subscription || undefined;
  }
}

export const storage = new DatabaseStorage();
