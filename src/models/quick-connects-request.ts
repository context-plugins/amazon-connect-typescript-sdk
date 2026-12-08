import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quickConnectConfigSchema, type QuickConnectConfig } from "./quick-connect-config.js";

export type QuickConnectsRequest = {
  /** A unique name of the quick connect. */
  name: string;
  /** The description of the quick connect. */
  description?: string;
  quickConnectConfig: QuickConnectConfig;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quickConnectsRequestSchema: Schema<QuickConnectsRequest> = s.object<QuickConnectsRequest>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    quickConnectConfig: quickConnectConfigSchema,
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      name: "Name",
      description: "Description",
      quickConnectConfig: "QuickConnectConfig",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
