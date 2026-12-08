import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const QuickConnectTypeListQuickConnects = {
  User: "USER",
  Queue: "QUEUE",
  PhoneNumber: "PHONE_NUMBER",
  Flow: "FLOW",
} as const;
export type QuickConnectTypeListQuickConnects =
  | (typeof QuickConnectTypeListQuickConnects)[keyof typeof QuickConnectTypeListQuickConnects]
  | (string & {});

export const quickConnectTypeListQuickConnectsSchema: EnumSchema<QuickConnectTypeListQuickConnects> =
  s.enumOf<QuickConnectTypeListQuickConnects>(QuickConnectTypeListQuickConnects);
