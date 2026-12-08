import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the data source. This field is only required for the EVENT integration type. */
export const SourceTypeInstanceIntegrationAssociationsRequest = {
  Salesforce: "SALESFORCE",
  Zendesk: "ZENDESK",
  Cases: "CASES",
} as const;
export type SourceTypeInstanceIntegrationAssociationsRequest =
  | (typeof SourceTypeInstanceIntegrationAssociationsRequest)[keyof typeof SourceTypeInstanceIntegrationAssociationsRequest]
  | (string & {});

export const sourceTypeInstanceIntegrationAssociationsRequestSchema: EnumSchema<SourceTypeInstanceIntegrationAssociationsRequest> =
  s.enumOf<SourceTypeInstanceIntegrationAssociationsRequest>(
    SourceTypeInstanceIntegrationAssociationsRequest,
  );
