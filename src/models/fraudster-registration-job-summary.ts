import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureDetailsSchema, type FailureDetails } from "./failure-details.js";
import { jobProgressSchema, type JobProgress } from "./job-progress.js";

export type FraudsterRegistrationJobSummary = {
  /** The client-provided name for the fraudster registration job. */
  jobName?: string;
  /** The service-generated identifier for the fraudster registration job. */
  jobId?: string;
  /** The current status of the fraudster registration job. */
  jobStatus?: string;
  /** The identifier of the domain that contains the fraudster registration job. */
  domainId?: string;
  /** A timestamp of when the fraudster registration job was created. */
  createdAt?: Date;
  /** A timestamp of when the fraudster registration job ended. */
  endedAt?: Date;
  failureDetails?: FailureDetails;
  jobProgress?: JobProgress;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fraudsterRegistrationJobSummarySchema: Schema<FraudsterRegistrationJobSummary> =
  s.object<FraudsterRegistrationJobSummary>(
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
