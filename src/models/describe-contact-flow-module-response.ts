import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactFlowModuleSchema, type ContactFlowModule } from "./contact-flow-module.js";

export type DescribeContactFlowModuleResponse = {
  contactFlowModule?: ContactFlowModule;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeContactFlowModuleResponseSchema: Schema<DescribeContactFlowModuleResponse> =
  s.object<DescribeContactFlowModuleResponse>(
    {
      contactFlowModule: s.optional(s.lazy(() => contactFlowModuleSchema)),
      _keysMap: {
        contactFlowModule: "ContactFlowModule",
      },
    },
    { additionalProperties: s.json() },
  );
