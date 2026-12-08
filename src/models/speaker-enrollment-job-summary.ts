import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureDetailsSchema, type FailureDetails } from "./failure-details.js";
import { jobProgressSchema, type JobProgress } from "./job-progress.js";

export type SpeakerEnrollmentJobSummary = {
  /** The client-provided name for the speaker enrollment job. */
  jobName?: string;
  /** The service-generated identifier for the speaker enrollment job. */
  jobId?: string;
  /** The current status of the speaker enrollment job. */
  jobStatus?: string;
  /** The identifier of the domain that contains the speaker enrollment job. */
  domainId?: string;
  /** A timestamp of when of the speaker enrollment job was created. */
  createdAt?: Date;
  /** A timestamp of when the speaker enrollment job ended. */
  endedAt?: Date;
  failureDetails?: FailureDetails;
  jobProgress?: JobProgress;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const speakerEnrollmentJobSummarySchema: Schema<SpeakerEnrollmentJobSummary> =
  s.object<SpeakerEnrollmentJobSummary>(
    {
      jobName: s.optional(s.string()),
      jobId: s.optional(s.string()),
      jobStatus: s.optional(s.string()),
      domainId: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      endedAt: s.optional(s.dateTime()),
      failureDetails: s.optional(s.lazy(() => failureDetailsSchema)),
      jobProgress: s.optional(s.lazy(() => jobProgressSchema)),
      _keysMap: {
        jobName: "JobName",
        jobId: "JobId",
        jobStatus: "JobStatus",
        domainId: "DomainId",
        createdAt: "CreatedAt",
        endedAt: "EndedAt",
        failureDetails: "FailureDetails",
        jobProgress: "JobProgress",
      },
    },
    { additionalProperties: s.json() },
  );
