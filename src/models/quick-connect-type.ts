import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of quick connect. In the Connect Customer admin website, when you create a quick
 * connect, you are prompted to assign one of the following types: Agent (USER), External
 * (PHONE_NUMBER), or Queue (QUEUE).
 */
export const QuickConnectType = {
  User: "USER",
  Queue: "QUEUE",
  PhoneNumber: "PHONE_NUMBER",
  Flow: "FLOW",
} as const;
export type QuickConnectType = (typeof QuickConnectType)[keyof typeof QuickConnectType] | (string & {});

export const quickConnectTypeSchema: EnumSchema<QuickConnectType> =
  s.enumOf<QuickConnectType>(QuickConnectType);
