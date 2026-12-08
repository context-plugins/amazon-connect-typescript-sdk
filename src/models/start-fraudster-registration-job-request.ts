import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputDataConfigSchema, type InputDataConfig } from "./input-data-config.js";
import { outputDataConfigSchema, type OutputDataConfig } from "./output-data-config.js";
import { registrationConfigSchema, type RegistrationConfig } from "./registration-config.js";

export type StartFraudsterRegistrationJobRequest = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** The name of the new fraudster registration job. */
  jobName?: string;
  /**
   * The identifier of the domain that contains the fraudster registration job and in which the
   * fraudsters are registered.
   */
  domainId: string;
  /**
   * The IAM role Amazon Resource Name (ARN) that grants Voice ID permissions to access customer's
   * buckets to read the input manifest file and write the Job output file. Refer to the Create and
   * edit a fraudster watchlist documentation for the permissions needed in this role.
   */
  dataAccessRoleArn: string;
  registrationConfig?: RegistrationConfig;
  inputDataConfig: InputDataConfig;
  outputDataConfig: OutputDataConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startFraudsterRegistrationJobRequestSchema: Schema<StartFraudsterRegistrationJobRequest> =
  s.object<StartFraudsterRegistrationJobRequest>(
    {
      clientToken: s.optional(s.string()),
      jobName: s.optional(s.string()),
      domainId: s.string(),
      dataAccessRoleArn: s.string(),
      registrationConfig: s.optional(s.lazy(() => registrationConfigSchema)),
      inputDataConfig: inputDataConfigSchema,
      outputDataConfig: outputDataConfigSchema,
      _keysMap: {
        clientToken: "ClientToken",
        jobName: "JobName",
        domainId: "DomainId",
        dataAccessRoleArn: "DataAccessRoleArn",
        registrationConfig: "RegistrationConfig",
        inputDataConfig: "InputDataConfig",
        outputDataConfig: "OutputDataConfig",
      },
    },
    { additionalProperties: s.json() },
  );
