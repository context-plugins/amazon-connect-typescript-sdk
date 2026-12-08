import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeDomainRequest = {
  /** The identifier of the domain that you are describing. */
  domainId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDomainRequestSchema: Schema<DescribeDomainRequest> = s.object<DescribeDomainRequest>(
  {
    domainId: s.string(),
    _keysMap: {
      domainId: "DomainId",
    },
  },
  { additionalProperties: s.json() },
);
