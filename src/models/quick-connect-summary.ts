import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { quickConnectTypeSchema, type QuickConnectType } from "./quick-connect-type.js";

export type QuickConnectSummary = {
  /** The identifier for the quick connect. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the quick connect. */
  arn?: string;
  /** The name of the quick connect. */
  name?: string;
  /**
   * The type of quick connect. In the Connect Customer admin website, when you create a quick
   * connect, you are prompted to assign one of the following types: Agent (USER), External
   * (PHONE_NUMBER), or Queue (QUEUE).
   */
  quickConnectType?: QuickConnectType;
  /** The timestamp when this resource was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where this resource was last modified. */
  lastModifiedRegion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quickConnectSummarySchema: Schema<QuickConnectSummary> = s.object<QuickConnectSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    quickConnectType: s.optional(s.lazy(() => quickConnectTypeSchema)),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      name: "Name",
      quickConnectType: "QuickConnectType",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
    },
  },
  { additionalProperties: s.json() },
);
