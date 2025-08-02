
import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import {
  patientListQuerySchema,
  ihsIdRequestSchema,
  encounterInputSchema,
  conditionInputSchema
} from './schema';

// Import handlers
import { getPatients } from './handlers/get_patients';
import { getPatientById } from './handlers/get_patient_by_id';
import { getIHSId } from './handlers/get_ihs_id';
import { createEncounter } from './handlers/create_encounter';
import { createCondition } from './handlers/create_condition';
import { getAuthToken } from './handlers/get_auth_token';
import { refreshAuthToken } from './handlers/refresh_auth_token';
import { getEncounters } from './handlers/get_encounters';
import { getConditions } from './handlers/get_conditions';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Patient management
  getPatients: publicProcedure
    .input(patientListQuerySchema.optional())
    .query(({ input }) => getPatients(input)),

  getPatientById: publicProcedure
    .input(z.string())
    .query(({ input }) => getPatientById(input)),

  // IHS ID management
  getIHSId: publicProcedure
    .input(ihsIdRequestSchema)
    .query(({ input }) => getIHSId(input)),

  // Encounter management
  createEncounter: publicProcedure
    .input(encounterInputSchema)
    .mutation(({ input }) => createEncounter(input)),

  getEncounters: publicProcedure
    .input(z.string().optional())
    .query(({ input }) => getEncounters(input)),

  // Condition management
  createCondition: publicProcedure
    .input(conditionInputSchema)
    .mutation(({ input }) => createCondition(input)),

  getConditions: publicProcedure
    .input(z.object({
      patientId: z.string().optional(),
      encounterId: z.string().optional()
    }).optional())
    .query(({ input }) => getConditions(input?.patientId, input?.encounterId)),

  // Auth token management
  getAuthToken: publicProcedure
    .query(() => getAuthToken()),

  refreshAuthToken: publicProcedure
    .mutation(() => refreshAuthToken()),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`Shazfa Mounira RME TRPC server listening at port: ${port}`);
}

start();
