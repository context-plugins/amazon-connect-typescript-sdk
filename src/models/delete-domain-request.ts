import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDomainRequest = {
  /** The identifier of the domain you want to delete. */
  domainId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDomainRequestSchema: Schema<DeleteDomainRequest> = s.object<DeleteDomainRequest>(
  {
    domainId: s.string(),
    _keysMap: {
      domainId: "DomainId",
    },
  },
  { additionalProperties: s.json() },
);
