import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of endpoint. */
export const TypeAmazonConnectServiceContactsApi = {
  TelephoneNumber: "TELEPHONE_NUMBER",
  Voip: "VOIP",
  ContactFlow: "CONTACT_FLOW",
  ConnectPhonenumberArn: "CONNECT_PHONENUMBER_ARN",
  EmailAddress: "EMAIL_ADDRESS",
} as const;
export type TypeAmazonConnectServiceContactsApi =
  | (typeof TypeAmazonConnectServiceContactsApi)[keyof typeof TypeAmazonConnectServiceContactsApi]
  | (string & {});

export const typeAmazonConnectServiceContactsApiSchema: EnumSchema<TypeAmazonConnectServiceContactsApi> =
  s.enumOf<TypeAmazonConnectServiceContactsApi>(TypeAmazonConnectServiceContactsApi);
