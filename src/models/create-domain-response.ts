import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDomainResponse = {
  /** The unique identifier of the Cases domain. */
  domainId: string;
  /** The Amazon Resource Name (ARN) for the Cases domain. */
  domainArn: string;
  /** The status of the domain. */
  domainStatus: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDomainResponseSchema: Schema<CreateDomainResponse> = s.object<CreateDomainResponse>(
  {
    domainId: s.string(),
    domainArn: s.string(),
    domainStatus: s.string(),
  },
  { additionalProperties: s.json() },
);
