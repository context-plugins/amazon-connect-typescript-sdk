import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateUseCaseResponse = {
  /** The identifier of the use case. */
  useCaseId?: string;
  /** The Amazon Resource Name (ARN) for the use case. */
  useCaseArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createUseCaseResponseSchema: Schema<CreateUseCaseResponse> = s.object<CreateUseCaseResponse>(
  {
    useCaseId: s.optional(s.string()),
    useCaseArn: s.optional(s.string()),
    _keysMap: {
      useCaseId: "UseCaseId",
      useCaseArn: "UseCaseArn",
    },
  },
  { additionalProperties: s.json() },
);
