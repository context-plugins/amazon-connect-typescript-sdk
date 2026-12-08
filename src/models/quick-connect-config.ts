import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowQuickConnectConfigSchema, type FlowQuickConnectConfig } from "./flow-quick-connect-config.js";
import {
  phoneNumberQuickConnectConfigSchema,
  type PhoneNumberQuickConnectConfig,
} from "./phone-number-quick-connect-config.js";
import { queueQuickConnectConfigSchema, type QueueQuickConnectConfig } from "./queue-quick-connect-config.js";
import { quickConnectTypeSchema, type QuickConnectType } from "./quick-connect-type.js";
import { userQuickConnectConfigSchema, type UserQuickConnectConfig } from "./user-quick-connect-config.js";

export type QuickConnectConfig = {
  /**
   * The type of quick connect. In the Connect Customer admin website, when you create a quick
   * connect, you are prompted to assign one of the following types: Agent (USER), External
   * (PHONE_NUMBER), or Queue (QUEUE).
   */
  quickConnectType: QuickConnectType;
  userConfig?: UserQuickConnectConfig;
  queueConfig?: QueueQuickConnectConfig;
  phoneConfig?: PhoneNumberQuickConnectConfig;
  flowConfig?: FlowQuickConnectConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quickConnectConfigSchema: Schema<QuickConnectConfig> = s.object<QuickConnectConfig>(
  {
    quickConnectType: quickConnectTypeSchema,
    userConfig: s.optional(s.lazy(() => userQuickConnectConfigSchema)),
    queueConfig: s.optional(s.lazy(() => queueQuickConnectConfigSchema)),
    phoneConfig: s.optional(s.lazy(() => phoneNumberQuickConnectConfigSchema)),
    flowConfig: s.optional(s.lazy(() => flowQuickConnectConfigSchema)),
    _keysMap: {
      quickConnectType: "QuickConnectType",
      userConfig: "UserConfig",
      queueConfig: "QueueConfig",
      phoneConfig: "PhoneConfig",
      flowConfig: "FlowConfig",
    },
  },
  { additionalProperties: s.json() },
);
