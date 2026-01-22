import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Enums
export const userTypeEnum = pgEnum("user_type", ["parent", "specialist"]);
export const specialistTypeEnum = pgEnum("specialist_type", ["طبيب", "أخصائي علاج طبيعي", "أخصائي تخاطب", "أخصائي تكامل حسي", "أخصائي تغذية"]);
export const appointmentStatusEnum = pgEnum("appointment_status", ["مجدول", "مكتمل", "ملغي", "قيد الانتظار"]);
export const paymentStatusEnum = pgEnum("payment_status", ["مدفوع", "معلق", "فشل"]);
export const reportTypeEnum = pgEnum("report_type", ["تقييم", "متابعة", "تقرير شهري", "خطة علاجية"]);

// Users table
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name").notNull(),
  userType: userTypeEnum("user_type").notNull(),
  phone: text("phone"),
  avatar: text("avatar"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Specialist profile
export const specialists = pgTable("specialists", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  specialistType: specialistTypeEnum("specialist_type").notNull(),
  licenseNumber: text("license_number"),
  bio: text("bio"),
  yearsOfExperience: integer("years_of_experience"),
  rating: integer("rating").default(5),
  hourlyRate: integer("hourly_rate"),
  availableOnline: boolean("available_online").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Children/Patients table
export const children = pgTable("children", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  parentId: varchar("parent_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  dateOfBirth: timestamp("date_of_birth").notNull(),
  gender: text("gender").notNull(),
  diagnosis: text("diagnosis"),
  notes: text("notes"),
  avatar: text("avatar"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Appointments table
export const appointments = pgTable("appointments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  childId: varchar("child_id").notNull().references(() => children.id, { onDelete: "cascade" }),
  specialistId: varchar("specialist_id").notNull().references(() => specialists.id, { onDelete: "cascade" }),
  parentId: varchar("parent_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  scheduledDate: timestamp("scheduled_date").notNull(),
  duration: integer("duration").notNull().default(60), // in minutes
  status: appointmentStatusEnum("status").notNull().default("قيد الانتظار"),
  sessionType: text("session_type").notNull(), // "online" or "in-person"
  notes: text("notes"),
  meetingLink: text("meeting_link"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Exercises library
export const exercises = pgTable("exercises", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  duration: integer("duration"), // in minutes
  difficulty: text("difficulty").notNull(), // "سهل", "متوسط", "صعب"
  videoUrl: text("video_url"),
  thumbnailUrl: text("thumbnail_url"),
  instructions: text("instructions").array(),
  targetAreas: text("target_areas").array(),
  createdBy: varchar("created_by").references(() => specialists.id),
  isPublic: boolean("is_public").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Exercise assignments
export const exerciseAssignments = pgTable("exercise_assignments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  childId: varchar("child_id").notNull().references(() => children.id, { onDelete: "cascade" }),
  exerciseId: varchar("exercise_id").notNull().references(() => exercises.id, { onDelete: "cascade" }),
  specialistId: varchar("specialist_id").notNull().references(() => specialists.id),
  frequency: text("frequency"), // "يومياً", "3 مرات أسبوعياً", etc.
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date"),
  notes: text("notes"),
  isCompleted: boolean("is_completed").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Medical reports
export const medicalReports = pgTable("medical_reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  childId: varchar("child_id").notNull().references(() => children.id, { onDelete: "cascade" }),
  specialistId: varchar("specialist_id").notNull().references(() => specialists.id),
  appointmentId: varchar("appointment_id").references(() => appointments.id),
  reportType: reportTypeEnum("report_type").notNull(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  observations: text("observations"),
  recommendations: text("recommendations"),
  attachments: text("attachments").array(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Messages/Chat
export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  senderId: varchar("sender_id").notNull().references(() => users.id),
  receiverId: varchar("receiver_id").notNull().references(() => users.id),
  childId: varchar("child_id").references(() => children.id), // optional context
  content: text("content").notNull(),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Payments/Subscriptions
export const payments = pgTable("payments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  appointmentId: varchar("appointment_id").references(() => appointments.id),
  amount: integer("amount").notNull(),
  currency: text("currency").notNull().default("SAR"),
  status: paymentStatusEnum("status").notNull().default("معلق"),
  paymentMethod: text("payment_method"),
  transactionId: text("transaction_id"),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Subscriptions
export const subscriptions = pgTable("subscriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  planName: text("plan_name").notNull(),
  price: integer("price").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  isActive: boolean("is_active").default(true),
  features: text("features").array(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ one, many }) => ({
  specialist: one(specialists, {
    fields: [users.id],
    references: [specialists.userId],
  }),
  children: many(children),
  sentMessages: many(messages, { relationName: "sentMessages" }),
  receivedMessages: many(messages, { relationName: "receivedMessages" }),
  payments: many(payments),
  subscriptions: many(subscriptions),
  appointments: many(appointments),
}));

export const specialistsRelations = relations(specialists, ({ one, many }) => ({
  user: one(users, {
    fields: [specialists.userId],
    references: [users.id],
  }),
  appointments: many(appointments),
  exercises: many(exercises),
  exerciseAssignments: many(exerciseAssignments),
  medicalReports: many(medicalReports),
}));

export const childrenRelations = relations(children, ({ one, many }) => ({
  parent: one(users, {
    fields: [children.parentId],
    references: [users.id],
  }),
  appointments: many(appointments),
  exerciseAssignments: many(exerciseAssignments),
  medicalReports: many(medicalReports),
  messages: many(messages),
}));

export const appointmentsRelations = relations(appointments, ({ one, many }) => ({
  child: one(children, {
    fields: [appointments.childId],
    references: [children.id],
  }),
  specialist: one(specialists, {
    fields: [appointments.specialistId],
    references: [specialists.id],
  }),
  parent: one(users, {
    fields: [appointments.parentId],
    references: [users.id],
  }),
  medicalReports: many(medicalReports),
  payments: many(payments),
}));

export const exercisesRelations = relations(exercises, ({ one, many }) => ({
  creator: one(specialists, {
    fields: [exercises.createdBy],
    references: [specialists.id],
  }),
  assignments: many(exerciseAssignments),
}));

export const exerciseAssignmentsRelations = relations(exerciseAssignments, ({ one }) => ({
  child: one(children, {
    fields: [exerciseAssignments.childId],
    references: [children.id],
  }),
  exercise: one(exercises, {
    fields: [exerciseAssignments.exerciseId],
    references: [exercises.id],
  }),
  specialist: one(specialists, {
    fields: [exerciseAssignments.specialistId],
    references: [specialists.id],
  }),
}));

export const medicalReportsRelations = relations(medicalReports, ({ one }) => ({
  child: one(children, {
    fields: [medicalReports.childId],
    references: [children.id],
  }),
  specialist: one(specialists, {
    fields: [medicalReports.specialistId],
    references: [specialists.id],
  }),
  appointment: one(appointments, {
    fields: [medicalReports.appointmentId],
    references: [appointments.id],
  }),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  sender: one(users, {
    fields: [messages.senderId],
    references: [users.id],
    relationName: "sentMessages",
  }),
  receiver: one(users, {
    fields: [messages.receiverId],
    references: [users.id],
    relationName: "receivedMessages",
  }),
  child: one(children, {
    fields: [messages.childId],
    references: [children.id],
  }),
}));

export const paymentsRelations = relations(payments, ({ one }) => ({
  user: one(users, {
    fields: [payments.userId],
    references: [users.id],
  }),
  appointment: one(appointments, {
    fields: [payments.appointmentId],
    references: [appointments.id],
  }),
}));

export const subscriptionsRelations = relations(subscriptions, ({ one }) => ({
  user: one(users, {
    fields: [subscriptions.userId],
    references: [users.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSpecialistSchema = createInsertSchema(specialists).omit({
  id: true,
  createdAt: true,
});

export const insertChildSchema = createInsertSchema(children).omit({
  id: true,
  createdAt: true,
});

export const insertAppointmentSchema = createInsertSchema(appointments).omit({
  id: true,
  createdAt: true,
});

export const insertExerciseSchema = createInsertSchema(exercises).omit({
  id: true,
  createdAt: true,
});

export const insertExerciseAssignmentSchema = createInsertSchema(exerciseAssignments).omit({
  id: true,
  createdAt: true,
});

export const insertMedicalReportSchema = createInsertSchema(medicalReports).omit({
  id: true,
  createdAt: true,
});

export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  createdAt: true,
});

export const insertPaymentSchema = createInsertSchema(payments).omit({
  id: true,
  createdAt: true,
});

export const insertSubscriptionSchema = createInsertSchema(subscriptions).omit({
  id: true,
  createdAt: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertSpecialist = z.infer<typeof insertSpecialistSchema>;
export type Specialist = typeof specialists.$inferSelect;

export type InsertChild = z.infer<typeof insertChildSchema>;
export type Child = typeof children.$inferSelect;

export type InsertAppointment = z.infer<typeof insertAppointmentSchema>;
export type Appointment = typeof appointments.$inferSelect;

export type InsertExercise = z.infer<typeof insertExerciseSchema>;
export type Exercise = typeof exercises.$inferSelect;

export type InsertExerciseAssignment = z.infer<typeof insertExerciseAssignmentSchema>;
export type ExerciseAssignment = typeof exerciseAssignments.$inferSelect;

export type InsertMedicalReport = z.infer<typeof insertMedicalReportSchema>;
export type MedicalReport = typeof medicalReports.$inferSelect;

export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type Message = typeof messages.$inferSelect;

export type InsertPayment = z.infer<typeof insertPaymentSchema>;
export type Payment = typeof payments.$inferSelect;

export type InsertSubscription = z.infer<typeof insertSubscriptionSchema>;
export type Subscription = typeof subscriptions.$inferSelect;
