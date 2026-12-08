import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFraudsterRequest = {
  /** The identifier of the domain that contains the fraudster. */
  domainId: string;
  /** The identifier of the fraudster you want to delete. */
  fraudsterId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFraudsterRequestSchema: Schema<DeleteFraudsterRequest> = s.object<DeleteFraudsterRequest>(
  {
    domainId: s.string(),
    fraudsterId: s.string(),
    _keysMap: {
      domainId: "DomainId",
      fraudsterId: "FraudsterId",
    },
  },
  { additionalProperties: s.json() },
);
