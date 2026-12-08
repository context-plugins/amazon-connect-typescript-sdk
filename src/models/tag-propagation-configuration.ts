import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagPropagationConfiguration = {
  /**
   * Supported resource types for tag propagation. Determines which resources will receive
   * automatically propagated tags.
   */
  resourceType: string;
  /** The tags that will be applied to the created resource. */
  tagMap: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagPropagationConfigurationSchema: Schema<TagPropagationConfiguration> =
  s.object<TagPropagationConfiguration>(
    {
      resourceType: s.string(),
      tagMap: s.record(s.string(), s.string()),
    },
    { additionalProperties: s.json() },
  );
