import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the quick connect. */
export const QuickConnectTypeAmazonConnectServiceContactsApi = {
  User: "USER",
  Queue: "QUEUE",
  PhoneNumber: "PHONE_NUMBER",
  Flow: "FLOW",
} as const;
export type QuickConnectTypeAmazonConnectServiceContactsApi =
  | (typeof QuickConnectTypeAmazonConnectServiceContactsApi)[keyof typeof QuickConnectTypeAmazonConnectServiceContactsApi]
  | (string & {});

export const quickConnectTypeAmazonConnectServiceContactsApiSchema: EnumSchema<QuickConnectTypeAmazonConnectServiceContactsApi> =
  s.enumOf<QuickConnectTypeAmazonConnectServiceContactsApi>(QuickConnectTypeAmazonConnectServiceContactsApi);
