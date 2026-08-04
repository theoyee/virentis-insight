import { relations } from 'drizzle-orm';
import { integer, pgTable, serial, text, timestamp, doublePrecision, jsonb } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const scans = pgTable('scans', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  diseaseName: text('disease_name').notNull(),
  scientificName: text('scientific_name').notNull(),
  cropType: text('crop_type').notNull(),
  severity: text('severity').notNull(),
  confidence: doublePrecision('confidence').notNull(),
  description: text('description').notNull(),
  symptoms: jsonb('symptoms').$type<string[]>().notNull(),
  recommendations: jsonb('recommendations').$type<{
    chemical: string[];
    organic: string[];
    monitoring: string[];
  }>().notNull(),
  probabilities: jsonb('probabilities').$type<{
    disease: string;
    probability: number;
  }[]>().notNull(),
  preprocessedUrls: jsonb('preprocessed_urls').$type<{
    original: string;
    preprocessed: string;
    segmented: string;
    heatmap: string;
    overlay: string;
  }>(),
  stats: jsonb('stats').$type<{
    predictionId: string;
    timestamp: string;
    inferenceTimeMs: number;
    modelVersion: string;
    resolution: string;
  }>().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({
  scans: many(scans),
}));

export const scansRelations = relations(scans, ({ one }) => ({
  user: one(users, {
    fields: [scans.userId],
    references: [users.id],
  }),
}));
