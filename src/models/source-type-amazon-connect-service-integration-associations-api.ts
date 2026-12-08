import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The name of the source. */
export const SourceTypeAmazonConnectServiceIntegrationAssociationsApi = {
  Salesforce: "SALESFORCE",
  Zendesk: "ZENDESK",
  Cases: "CASES",
} as const;
export type SourceTypeAmazonConnectServiceIntegrationAssociationsApi =
  | (typeof SourceTypeAmazonConnectServiceIntegrationAssociationsApi)[keyof typeof SourceTypeAmazonConnectServiceIntegrationAssociationsApi]
  | (string & {});

export const sourceTypeAmazonConnectServiceIntegrationAssociationsApiSchema: EnumSchema<SourceTypeAmazonConnectServiceIntegrationAssociationsApi> =
  s.enumOf<SourceTypeAmazonConnectServiceIntegrationAssociationsApi>(
    SourceTypeAmazonConnectServiceIntegrationAssociationsApi,
  );
