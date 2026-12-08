import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enrollmentConfigSchema, type EnrollmentConfig } from "./enrollment-config.js";
import { failureDetailsSchema, type FailureDetails } from "./failure-details.js";
import { inputDataConfigSchema, type InputDataConfig } from "./input-data-config.js";
import { jobProgressSchema, type JobProgress } from "./job-progress.js";
import { outputDataConfigSchema, type OutputDataConfig } from "./output-data-config.js";

export type SpeakerEnrollmentJob = {
  /** The client-provided name for the speaker enrollment job. */
  jobName?: string;
  /** The service-generated identifier for the speaker enrollment job. */
  jobId?: string;
  /** The current status of the speaker enrollment job. */
  jobStatus?: string;
  /** The identifier of the domain that contains the speaker enrollment job. */
  domainId?: string;
  /**
   * The IAM role Amazon Resource Name (ARN) that grants Voice ID permissions to access customer's
   * buckets to read the input manifest file and write the job output file.
   */
  dataAccessRoleArn?: string;
  enrollmentConfig?: EnrollmentConfig;
  inputDataConfig?: InputDataConfig;
  outputDataConfig?: OutputDataConfig;
  /** A timestamp of when the speaker enrollment job was created. */
  createdAt?: Date;
  /** A timestamp of when the speaker enrollment job ended. */
  endedAt?: Date;
  failureDetails?: FailureDetails;
  jobProgress?: JobProgress;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const speakerEnrollmentJobSchema: Schema<SpeakerEnrollmentJob> = s.object<SpeakerEnrollmentJob>(
  {
    jobName: s.optional(s.string()),
    jobId: s.optional(s.string()),
    jobStatus: s.optional(s.string()),
    domainId: s.optional(s.string()),
    dataAccessRoleArn: s.optional(s.string()),
    enrollmentConfig: s.optional(s.lazy(() => enrollmentConfigSchema)),
    inputDataConfig: s.optional(s.lazy(() => inputDataConfigSchema)),
    outputDataConfig: s.optional(s.lazy(() => outputDataConfigSchema)),
    createdAt: s.optional(s.dateTime()),
    endedAt: s.optional(s.dateTime()),
    failureDetails: s.optional(s.lazy(() => failureDetailsSchema)),
    jobProgress: s.optional(s.lazy(() => jobProgressSchema)),
    _keysMap: {
      jobName: "JobName",
      jobId: "JobId",
      jobStatus: "JobStatus",
      domainId: "DomainId",
      dataAccessRoleArn: "DataAccessRoleArn",
      enrollmentConfig: "EnrollmentConfig",
      inputDataConfig: "InputDataConfig",
      outputDataConfig: "OutputDataConfig",
      createdAt: "CreatedAt",
      endedAt: "EndedAt",
      failureDetails: "FailureDetails",
      jobProgress: "JobProgress",
    },
  },
  { additionalProperties: s.json() },
);
