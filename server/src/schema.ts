
import { z } from 'zod';

// Patient schema
export const patientSchema = z.object({
  id: z.string(),
  name: z.string(),
  medical_record_number: z.string(),
  date_of_birth: z.coerce.date(),
  gender: z.enum(['male', 'female', 'other']),
  phone: z.string().nullable(),
  address: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Patient = z.infer<typeof patientSchema>;

// Auth token schema for Firebase storage
export const authTokenSchema = z.object({
  access_token: z.string(),
  token_type: z.string(),
  expires_in: z.number(),
  expires_at: z.coerce.date(),
  created_at: z.coerce.date()
});

export type AuthToken = z.infer<typeof authTokenSchema>;

// Encounter form input schema
export const encounterInputSchema = z.object({
  patient_id: z.string(),
  encounter_id: z.string().optional(),
  encounter_date: z.coerce.date(),
  encounter_type: z.string(),
  practitioner_id: z.string(),
  location_id: z.string(),
  diagnosis: z.string().nullable(),
  notes: z.string().nullable(),
  status: z.enum(['planned', 'arrived', 'triaged', 'in-progress', 'onleave', 'finished', 'cancelled'])
});

export type EncounterInput = z.infer<typeof encounterInputSchema>;

// Encounter response schema
export const encounterSchema = z.object({
  id: z.string(),
  patient_id: z.string(),
  encounter_id: z.string(),
  encounter_date: z.coerce.date(),
  encounter_type: z.string(),
  practitioner_id: z.string(),
  location_id: z.string(),
  diagnosis: z.string().nullable(),
  notes: z.string().nullable(),
  status: z.string(),
  satu_sehat_id: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Encounter = z.infer<typeof encounterSchema>;

// Condition form input schema
export const conditionInputSchema = z.object({
  patient_id: z.string(),
  encounter_id: z.string().optional(),
  condition_code: z.string(),
  condition_display: z.string(),
  clinical_status: z.enum(['active', 'recurrence', 'relapse', 'inactive', 'remission', 'resolved']),
  verification_status: z.enum(['unconfirmed', 'provisional', 'differential', 'confirmed', 'refuted', 'entered-in-error']),
  category: z.string(),
  severity: z.enum(['mild', 'moderate', 'severe']).optional(),
  onset_date: z.coerce.date().optional(),
  recorded_date: z.coerce.date(),
  notes: z.string().nullable()
});

export type ConditionInput = z.infer<typeof conditionInputSchema>;

// Condition response schema
export const conditionSchema = z.object({
  id: z.string(),
  patient_id: z.string(),
  encounter_id: z.string().nullable(),
  condition_code: z.string(),
  condition_display: z.string(),
  clinical_status: z.string(),
  verification_status: z.string(),
  category: z.string(),
  severity: z.string().nullable(),
  onset_date: z.coerce.date().nullable(),
  recorded_date: z.coerce.date(),
  notes: z.string().nullable(),
  satu_sehat_id: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Condition = z.infer<typeof conditionSchema>;

// IHS ID request schema
export const ihsIdRequestSchema = z.object({
  patient_id: z.string()
});

export type IHSIdRequest = z.infer<typeof ihsIdRequestSchema>;

// IHS ID response schema
export const ihsIdResponseSchema = z.object({
  ihs_id: z.string(),
  patient_id: z.string()
});

export type IHSIdResponse = z.infer<typeof ihsIdResponseSchema>;

// Date filter schema
export const dateFilterSchema = z.object({
  start_date: z.coerce.date().optional(),
  end_date: z.coerce.date().optional()
});

export type DateFilter = z.infer<typeof dateFilterSchema>;

// Patient list query schema
export const patientListQuerySchema = z.object({
  start_date: z.coerce.date().optional(),
  end_date: z.coerce.date().optional(),
  search: z.string().optional()
});

export type PatientListQuery = z.infer<typeof patientListQuerySchema>;
