import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDataIntegrationAssociationResponse = {
  /** A unique identifier. for the DataIntegrationAssociation. */
  dataIntegrationAssociationId?: string;
  /** The Amazon Resource Name (ARN) for the DataIntegration. */
  dataIntegrationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataIntegrationAssociationResponseSchema: Schema<CreateDataIntegrationAssociationResponse> =
  s.object<CreateDataIntegrationAssociationResponse>(
    {
      dataIntegrationAssociationId: s.optional(s.string()),
      dataIntegrationArn: s.optional(s.string()),
      _keysMap: {
        dataIntegrationAssociationId: "DataIntegrationAssociationId",
        dataIntegrationArn: "DataIntegrationArn",
      },
    },
    { additionalProperties: s.json() },
  );
