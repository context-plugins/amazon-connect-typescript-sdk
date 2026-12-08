import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplicationAssociationSummary = {
  /** The Amazon Resource Name (ARN) of the Application Association. */
  applicationAssociationArn?: string;
  /** The Amazon Resource Name (ARN) of the Application. */
  applicationArn?: string;
  /** The identifier for the client that is associated with the Application Association. */
  clientId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationAssociationSummarySchema: Schema<ApplicationAssociationSummary> =
  s.object<ApplicationAssociationSummary>(
    {
      applicationAssociationArn: s.optional(s.string()),
      applicationArn: s.optional(s.string()),
      clientId: s.optional(s.string()),
      _keysMap: {
        applicationAssociationArn: "ApplicationAssociationArn",
        applicationArn: "ApplicationArn",
        clientId: "ClientId",
      },
    },
    { additionalProperties: s.json() },
  );
