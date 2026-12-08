import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { speakerEnrollmentJobSchema, type SpeakerEnrollmentJob } from "./speaker-enrollment-job.js";

export type StartSpeakerEnrollmentJobResponse = {
  job?: SpeakerEnrollmentJob;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startSpeakerEnrollmentJobResponseSchema: Schema<StartSpeakerEnrollmentJobResponse> =
  s.object<StartSpeakerEnrollmentJobResponse>(
    {
      job: s.optional(s.lazy(() => speakerEnrollmentJobSchema)),
      _keysMap: {
        job: "Job",
      },
    },
    { additionalProperties: s.json() },
  );
