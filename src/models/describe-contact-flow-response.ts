import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactFlowSchema, type ContactFlow } from "./contact-flow.js";

export type DescribeContactFlowResponse = {
  contactFlow?: ContactFlow;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeContactFlowResponseSchema: Schema<DescribeContactFlowResponse> =
  s.object<DescribeContactFlowResponse>(
    {
      contactFlow: s.optional(s.lazy(() => contactFlowSchema)),
      _keysMap: {
        contactFlow: "ContactFlow",
      },
    },
    { additionalProperties: s.json() },
  );
