
import { serial, text, pgTable, timestamp, pgEnum } from 'drizzle-orm/pg-core';

// Enums
export const genderEnum = pgEnum('gender', ['male', 'female', 'other']);
export const encounterStatusEnum = pgEnum('encounter_status', ['planned', 'arrived', 'triaged', 'in-progress', 'onleave', 'finished', 'cancelled']);
export const clinicalStatusEnum = pgEnum('clinical_status', ['active', 'recurrence', 'relapse', 'inactive', 'remission', 'resolved']);
export const verificationStatusEnum = pgEnum('verification_status', ['unconfirmed', 'provisional', 'differential', 'confirmed', 'refuted', 'entered-in-error']);
export const severityEnum = pgEnum('severity', ['mild', 'moderate', 'severe']);

// Patients table
export const patientsTable = pgTable('patients', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  medical_record_number: text('medical_record_number').notNull(),
  date_of_birth: timestamp('date_of_birth').notNull(),
  gender: genderEnum('gender').notNull(),
  phone: text('phone'),
  address: text('address'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Auth tokens table for Firebase token storage
export const authTokensTable = pgTable('auth_tokens', {
  id: serial('id').primaryKey(),
  access_token: text('access_token').notNull(),
  token_type: text('token_type').notNull(),
  expires_in: serial('expires_in').notNull(),
  expires_at: timestamp('expires_at').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull()
});

// Encounters table
export const encountersTable = pgTable('encounters', {
  id: text('id').primaryKey(),
  patient_id: text('patient_id').notNull(),
  encounter_id: text('encounter_id').notNull(),
  encounter_date: timestamp('encounter_date').notNull(),
  encounter_type: text('encounter_type').notNull(),
  practitioner_id: text('practitioner_id').notNull(),
  location_id: text('location_id').notNull(),
  diagnosis: text('diagnosis'),
  notes: text('notes'),
  status: encounterStatusEnum('status').notNull(),
  satu_sehat_id: text('satu_sehat_id'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Conditions table
export const conditionsTable = pgTable('conditions', {
  id: text('id').primaryKey(),
  patient_id: text('patient_id').notNull(),
  encounter_id: text('encounter_id'),
  condition_code: text('condition_code').notNull(),
  condition_display: text('condition_display').notNull(),
  clinical_status: clinicalStatusEnum('clinical_status').notNull(),
  verification_status: verificationStatusEnum('verification_status').notNull(),
  category: text('category').notNull(),
  severity: severityEnum('severity'),
  onset_date: timestamp('onset_date'),
  recorded_date: timestamp('recorded_date').notNull(),
  notes: text('notes'),
  satu_sehat_id: text('satu_sehat_id'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// TypeScript types for the table schemas
export type Patient = typeof patientsTable.$inferSelect;
export type NewPatient = typeof patientsTable.$inferInsert;

export type AuthToken = typeof authTokensTable.$inferSelect;
export type NewAuthToken = typeof authTokensTable.$inferInsert;

export type Encounter = typeof encountersTable.$inferSelect;
export type NewEncounter = typeof encountersTable.$inferInsert;

export type Condition = typeof conditionsTable.$inferSelect;
export type NewCondition = typeof conditionsTable.$inferInsert;

// Export all tables for proper query building
export const tables = {
  patients: patientsTable,
  authTokens: authTokensTable,
  encounters: encountersTable,
  conditions: conditionsTable
};
