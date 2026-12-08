import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quickConnectConfigSchema, type QuickConnectConfig } from "./quick-connect-config.js";

export type QuickConnect = {
  /** The Amazon Resource Name (ARN) of the quick connect. */
  quickConnectArn?: string;
  /** The identifier for the quick connect. */
  quickConnectId?: string;
  /** The name of the quick connect. */
  name?: string;
  /** The description. */
  description?: string;
  quickConnectConfig?: QuickConnectConfig;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quickConnectSchema: Schema<QuickConnect> = s.object<QuickConnect>(
  {
    quickConnectArn: s.optional(s.string()),
    quickConnectId: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    quickConnectConfig: s.optional(s.lazy(() => quickConnectConfigSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      quickConnectArn: "QuickConnectARN",
      quickConnectId: "QuickConnectId",
      name: "Name",
      description: "Description",
      quickConnectConfig: "QuickConnectConfig",
      tags: "Tags",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
