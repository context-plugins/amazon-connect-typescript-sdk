import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contactFlowModuleAliasInfoSchema,
  type ContactFlowModuleAliasInfo,
} from "./contact-flow-module-alias-info.js";

export type DescribeContactFlowModuleAliasResponse = {
  contactFlowModuleAlias?: ContactFlowModuleAliasInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeContactFlowModuleAliasResponseSchema: Schema<DescribeContactFlowModuleAliasResponse> =
  s.object<DescribeContactFlowModuleAliasResponse>(
    {
      contactFlowModuleAlias: s.optional(s.lazy(() => contactFlowModuleAliasInfoSchema)),
      _keysMap: {
        contactFlowModuleAlias: "ContactFlowModuleAlias",
      },
    },
    { additionalProperties: s.json() },
  );
