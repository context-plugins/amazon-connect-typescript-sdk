import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the AI agent. The valid value is THIRD_PARTY. */
export const TypeAmazonConnectServiceOperationsApi = {
  ThirdParty: "THIRD_PARTY",
} as const;
export type TypeAmazonConnectServiceOperationsApi =
  | (typeof TypeAmazonConnectServiceOperationsApi)[keyof typeof TypeAmazonConnectServiceOperationsApi]
  | (string & {});

export const typeAmazonConnectServiceOperationsApiSchema: EnumSchema<TypeAmazonConnectServiceOperationsApi> =
  s.enumOf<TypeAmazonConnectServiceOperationsApi>(TypeAmazonConnectServiceOperationsApi);
