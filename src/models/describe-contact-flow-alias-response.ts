import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactFlowAliasInfoSchema, type ContactFlowAliasInfo } from "./contact-flow-alias-info.js";

export type DescribeContactFlowAliasResponse = {
  contactFlowAlias?: ContactFlowAliasInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeContactFlowAliasResponseSchema: Schema<DescribeContactFlowAliasResponse> =
  s.object<DescribeContactFlowAliasResponse>(
    {
      contactFlowAlias: s.optional(s.lazy(() => contactFlowAliasInfoSchema)),
      _keysMap: {
        contactFlowAlias: "ContactFlowAlias",
      },
    },
    { additionalProperties: s.json() },
  );
