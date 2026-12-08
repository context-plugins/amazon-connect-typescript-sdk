import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type EvaluatorUserUnion = {
  /** Represents the Connect Customer ARN of the user. */
  connectUserArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluatorUserUnionSchema: Schema<EvaluatorUserUnion> = s.object<EvaluatorUserUnion>(
  {
    connectUserArn: s.optional(s.string()),
    _keysMap: {
      connectUserArn: "ConnectUserArn",
    },
  },
  { additionalProperties: s.json() },
);
