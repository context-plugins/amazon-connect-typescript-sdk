import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactFlowTypeAmazonConnectServiceOperationsApiSchema,
  type ContactFlowTypeAmazonConnectServiceOperationsApi,
} from "./contact-flow-type-amazon-connect-service-operations-api.js";

export type ContactFlowTypeCondition = {
  /** Contact flow type of the contact flow type condition. */
  contactFlowType?: ContactFlowTypeAmazonConnectServiceOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowTypeConditionSchema: Schema<ContactFlowTypeCondition> =
  s.object<ContactFlowTypeCondition>(
    {
      contactFlowType: s.optional(s.lazy(() => contactFlowTypeAmazonConnectServiceOperationsApiSchema)),
      _keysMap: {
        contactFlowType: "ContactFlowType",
      },
    },
    { additionalProperties: s.json() },
  );
