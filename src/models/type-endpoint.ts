import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of the endpoint. */
export const TypeEndpoint = {
  TelephoneNumber: "TELEPHONE_NUMBER",
  Voip: "VOIP",
  ContactFlow: "CONTACT_FLOW",
  ConnectPhonenumberArn: "CONNECT_PHONENUMBER_ARN",
  EmailAddress: "EMAIL_ADDRESS",
} as const;
export type TypeEndpoint = (typeof TypeEndpoint)[keyof typeof TypeEndpoint] | (string & {});

export const typeEndpointSchema: EnumSchema<TypeEndpoint> = s.enumOf<TypeEndpoint>(TypeEndpoint);
