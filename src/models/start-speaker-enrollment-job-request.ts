import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { enrollmentConfigSchema, type EnrollmentConfig } from "./enrollment-config.js";
import { inputDataConfigSchema, type InputDataConfig } from "./input-data-config.js";
import { outputDataConfigSchema, type OutputDataConfig } from "./output-data-config.js";

export type StartSpeakerEnrollmentJobRequest = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** A name for your speaker enrollment job. */
  jobName?: string;
  /**
   * The identifier of the domain that contains the speaker enrollment job and in which the speakers
   * are enrolled.
   */
  domainId: string;
  /**
   * The IAM role Amazon Resource Name (ARN) that grants Voice ID permissions to access customer's
   * buckets to read the input manifest file and write the job output file. Refer to Batch
   * enrollment using audio data from prior calls for the permissions needed in this role.
   */
  dataAccessRoleArn: string;
  enrollmentConfig?: EnrollmentConfig;
  inputDataConfig: InputDataConfig;
  outputDataConfig: OutputDataConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startSpeakerEnrollmentJobRequestSchema: Schema<StartSpeakerEnrollmentJobRequest> =
  s.object<StartSpeakerEnrollmentJobRequest>(
    {
      clientToken: s.optional(s.string()),
      jobName: s.optional(s.string()),
      domainId: s.string(),
      dataAccessRoleArn: s.string(),
      enrollmentConfig: s.optional(s.lazy(() => enrollmentConfigSchema)),
      inputDataConfig: inputDataConfigSchema,
      outputDataConfig: outputDataConfigSchema,
      _keysMap: {
        clientToken: "ClientToken",
        jobName: "JobName",
        domainId: "DomainId",
        dataAccessRoleArn: "DataAccessRoleArn",
        enrollmentConfig: "EnrollmentConfig",
        inputDataConfig: "InputDataConfig",
        outputDataConfig: "OutputDataConfig",
      },
    },
    { additionalProperties: s.json() },
  );
