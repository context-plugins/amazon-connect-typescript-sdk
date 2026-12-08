import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeFraudsterRegistrationJobRequest = {
  /** The identifier of the domain that contains the fraudster registration job. */
  domainId: string;
  /** The identifier of the fraudster registration job you are describing. */
  jobId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFraudsterRegistrationJobRequestSchema: Schema<DescribeFraudsterRegistrationJobRequest> =
  s.object<DescribeFraudsterRegistrationJobRequest>(
    {
      domainId: s.string(),
      jobId: s.string(),
      _keysMap: {
        domainId: "DomainId",
        jobId: "JobId",
      },
    },
    { additionalProperties: s.json() },
  );
