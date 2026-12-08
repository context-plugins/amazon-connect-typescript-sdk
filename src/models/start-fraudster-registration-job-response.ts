import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fraudsterRegistrationJobSchema,
  type FraudsterRegistrationJob,
} from "./fraudster-registration-job.js";

export type StartFraudsterRegistrationJobResponse = {
  job?: FraudsterRegistrationJob;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startFraudsterRegistrationJobResponseSchema: Schema<StartFraudsterRegistrationJobResponse> =
  s.object<StartFraudsterRegistrationJobResponse>(
    {
      job: s.optional(s.lazy(() => fraudsterRegistrationJobSchema)),
      _keysMap: {
        job: "Job",
      },
    },
    { additionalProperties: s.json() },
  );
