import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureDetailsSchema, type FailureDetails } from "./failure-details.js";
import { inputDataConfigSchema, type InputDataConfig } from "./input-data-config.js";
import { jobProgressSchema, type JobProgress } from "./job-progress.js";
import { outputDataConfigSchema, type OutputDataConfig } from "./output-data-config.js";
import { registrationConfigSchema, type RegistrationConfig } from "./registration-config.js";

export type FraudsterRegistrationJob = {
  /** The client-provided name for the fraudster registration job. */
  jobName?: string;
  /** The service-generated identifier for the fraudster registration job. */
  jobId?: string;
  /** The current status of the fraudster registration job. */
  jobStatus?: string;
  /** The identifier of the domain that contains the fraudster registration job. */
  domainId?: string;
  /**
   * The IAM role Amazon Resource Name (ARN) that grants Voice ID permissions to access customer's
   * buckets to read the input manifest file and write the job output file.
   */
  dataAccessRoleArn?: string;
  registrationConfig?: RegistrationConfig;
  inputDataConfig?: InputDataConfig;
  outputDataConfig?: OutputDataConfig;
  /** A timestamp of when the fraudster registration job was created. */
  createdAt?: Date;
  /** A timestamp of when the fraudster registration job ended. */
  endedAt?: Date;
  failureDetails?: FailureDetails;
  jobProgress?: JobProgress;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fraudsterRegistrationJobSchema: Schema<FraudsterRegistrationJob> =
  s.object<FraudsterRegistrationJob>(
    {
      jobName: s.optional(s.string()),
      jobId: s.optional(s.string()),
      jobStatus: s.optional(s.string()),
      domainId: s.optional(s.string()),
      dataAccessRoleArn: s.optional(s.string()),
      registrationConfig: s.optional(s.lazy(() => registrationConfigSchema)),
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
        registrationConfig: "RegistrationConfig",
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
