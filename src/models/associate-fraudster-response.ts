import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fraudsterSchema, type Fraudster } from "./fraudster.js";

export type AssociateFraudsterResponse = {
  fraudster?: Fraudster;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const associateFraudsterResponseSchema: Schema<AssociateFraudsterResponse> =
  s.object<AssociateFraudsterResponse>(
    {
      fraudster: s.optional(s.lazy(() => fraudsterSchema)),
      _keysMap: {
        fraudster: "Fraudster",
      },
    },
    { additionalProperties: s.json() },
  );
