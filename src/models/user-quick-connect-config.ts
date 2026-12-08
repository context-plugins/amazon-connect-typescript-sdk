import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserQuickConnectConfig = {
  /** The identifier of the user. */
  userId: string;
  /** The identifier of the flow. */
  contactFlowId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userQuickConnectConfigSchema: Schema<UserQuickConnectConfig> = s.object<UserQuickConnectConfig>(
  {
    userId: s.string(),
    contactFlowId: s.string(),
    _keysMap: {
      userId: "UserId",
      contactFlowId: "ContactFlowId",
    },
  },
  { additionalProperties: s.json() },
);
