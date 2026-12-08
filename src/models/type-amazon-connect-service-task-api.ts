import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the type of field. */
export const TypeAmazonConnectServiceTaskApi = {
  Name: "NAME",
  Description: "DESCRIPTION",
  ScheduledTime: "SCHEDULED_TIME",
  QuickConnect: "QUICK_CONNECT",
  Url: "URL",
  Number: "NUMBER",
  Text: "TEXT",
  TextArea: "TEXT_AREA",
  DateTime: "DATE_TIME",
  Boolean: "BOOLEAN",
  SingleSelect: "SINGLE_SELECT",
  Email: "EMAIL",
  SelfAssign: "SELF_ASSIGN",
  ExpiryDuration: "EXPIRY_DURATION",
} as const;
export type TypeAmazonConnectServiceTaskApi =
  | (typeof TypeAmazonConnectServiceTaskApi)[keyof typeof TypeAmazonConnectServiceTaskApi]
  | (string & {});

export const typeAmazonConnectServiceTaskApiSchema: EnumSchema<TypeAmazonConnectServiceTaskApi> =
  s.enumOf<TypeAmazonConnectServiceTaskApi>(TypeAmazonConnectServiceTaskApi);
