import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateIntegrationAssociationResponse = {
  /** The identifier for the integration association. */
  integrationAssociationId?: string;
  /** The Amazon Resource Name (ARN) for the association. */
  integrationAssociationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createIntegrationAssociationResponseSchema: Schema<CreateIntegrationAssociationResponse> =
  s.object<CreateIntegrationAssociationResponse>(
    {
      integrationAssociationId: s.optional(s.string()),
      integrationAssociationArn: s.optional(s.string()),
      _keysMap: {
        integrationAssociationId: "IntegrationAssociationId",
        integrationAssociationArn: "IntegrationAssociationArn",
      },
    },
    { additionalProperties: s.json() },
  );
