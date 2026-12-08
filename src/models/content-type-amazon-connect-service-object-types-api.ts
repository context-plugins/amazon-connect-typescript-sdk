import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The content type of the field. Used for determining equality when searching. */
export const ContentTypeAmazonConnectServiceObjectTypesApi = {
  String: "STRING",
  Number: "NUMBER",
  PhoneNumber: "PHONE_NUMBER",
  EmailAddress: "EMAIL_ADDRESS",
  Name: "NAME",
} as const;
export type ContentTypeAmazonConnectServiceObjectTypesApi =
  | (typeof ContentTypeAmazonConnectServiceObjectTypesApi)[keyof typeof ContentTypeAmazonConnectServiceObjectTypesApi]
  | (string & {});

export const contentTypeAmazonConnectServiceObjectTypesApiSchema: EnumSchema<ContentTypeAmazonConnectServiceObjectTypesApi> =
  s.enumOf<ContentTypeAmazonConnectServiceObjectTypesApi>(ContentTypeAmazonConnectServiceObjectTypesApi);
