import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAmazonConnectServiceOperationsApiSchema,
  type TypeAmazonConnectServiceOperationsApi,
} from "./type-amazon-connect-service-operations-api.js";

export type AiAgent = {
  /** The Amazon Resource Name (ARN) of the AI agent. */
  arn?: string;
  /** The type of the AI agent. The valid value is THIRD_PARTY. */
  type?: TypeAmazonConnectServiceOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aiAgentSchema: Schema<AiAgent> = s.object<AiAgent>(
  {
    arn: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeAmazonConnectServiceOperationsApiSchema)),
    _keysMap: {
      arn: "Arn",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
