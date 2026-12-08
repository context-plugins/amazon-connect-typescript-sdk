import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { useCaseTypeSchema, type UseCaseType } from "./use-case-type.js";

export type UseCase = {
  /** The identifier for the use case. */
  useCaseId?: string;
  /** The Amazon Resource Name (ARN) for the use case. */
  useCaseArn?: string;
  /**
   * The type of use case to associate to the integration association. Each integration association
   * can have only one of each use case type.
   */
  useCaseType?: UseCaseType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const useCaseSchema: Schema<UseCase> = s.object<UseCase>(
  {
    useCaseId: s.optional(s.string()),
    useCaseArn: s.optional(s.string()),
    useCaseType: s.optional(s.lazy(() => useCaseTypeSchema)),
    _keysMap: {
      useCaseId: "UseCaseId",
      useCaseArn: "UseCaseArn",
      useCaseType: "UseCaseType",
    },
  },
  { additionalProperties: s.json() },
);
