import { relations } from "drizzle-orm";
import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

// Users table (Firebase Auth linked via uid string)
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  uid: text("uid").notNull().unique(), // Firebase Auth UID
  email: text("email").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Gmail Sent Logs table (tracking emails sent through our Gmail integration)
export const gmailSentLogs = pgTable("gmail_sent_logs", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  recipient: text("recipient").notNull(),
  subject: text("subject").notNull(),
  body: text("body").notNull(),
  status: text("status").notNull(), // 'sent' or 'draft' or 'failed'
  sentAt: timestamp("sent_at").defaultNow(),
});

// Saved Itineraries table (users can design their mountaineering itineraries and email/save them)
export const savedItineraries = pgTable("saved_itineraries", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  title: text("title").notNull(),
  destination: text("destination").notNull(),
  duration: text("duration").notNull(),
  details: text("details").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Define relations
export const usersRelations = relations(users, ({ many }) => ({
  sentLogs: many(gmailSentLogs),
  itineraries: many(savedItineraries),
}));

export const gmailSentLogsRelations = relations(gmailSentLogs, ({ one }) => ({
  user: one(users, {
    fields: [gmailSentLogs.userId],
    references: [users.id],
  }),
}));

export const savedItinerariesRelations = relations(savedItineraries, ({ one }) => ({
  user: one(users, {
    fields: [savedItineraries.userId],
    references: [users.id],
  }),
}));
