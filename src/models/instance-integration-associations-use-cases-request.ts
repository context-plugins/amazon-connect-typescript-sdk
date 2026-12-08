import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { useCaseTypeSchema, type UseCaseType } from "./use-case-type.js";

export type InstanceIntegrationAssociationsUseCasesRequest = {
  /**
   * The type of use case to associate to the integration association. Each integration association
   * can have only one of each use case type.
   */
  useCaseType: UseCaseType;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceIntegrationAssociationsUseCasesRequestSchema: Schema<InstanceIntegrationAssociationsUseCasesRequest> =
  s.object<InstanceIntegrationAssociationsUseCasesRequest>(
    {
      useCaseType: useCaseTypeSchema,
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        useCaseType: "UseCaseType",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
