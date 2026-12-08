import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { speakerEnrollmentJobSchema, type SpeakerEnrollmentJob } from "./speaker-enrollment-job.js";

export type DescribeSpeakerEnrollmentJobResponse = {
  job?: SpeakerEnrollmentJob;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSpeakerEnrollmentJobResponseSchema: Schema<DescribeSpeakerEnrollmentJobResponse> =
  s.object<DescribeSpeakerEnrollmentJobResponse>(
    {
      job: s.optional(s.lazy(() => speakerEnrollmentJobSchema)),
      _keysMap: {
        job: "Job",
      },
    },
    { additionalProperties: s.json() },
  );
