import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactFlowStateSchema, type ContactFlowState } from "./contact-flow-state.js";
import { contactFlowStatusSchema, type ContactFlowStatus } from "./contact-flow-status.js";
import { contactFlowTypeSchema, type ContactFlowType } from "./contact-flow-type.js";

export type ContactFlowSummary = {
  /** The identifier of the flow. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the flow. */
  arn?: string;
  /** The name of the flow. */
  name?: string;
  /** The type of flow. */
  contactFlowType?: ContactFlowType;
  /** The type of flow. */
  contactFlowState?: ContactFlowState;
  /** The status of the flow. */
  contactFlowStatus?: ContactFlowStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowSummarySchema: Schema<ContactFlowSummary> = s.object<ContactFlowSummary>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    contactFlowType: s.optional(s.lazy(() => contactFlowTypeSchema)),
    contactFlowState: s.optional(s.lazy(() => contactFlowStateSchema)),
    contactFlowStatus: s.optional(s.lazy(() => contactFlowStatusSchema)),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      name: "Name",
      contactFlowType: "ContactFlowType",
      contactFlowState: "ContactFlowState",
      contactFlowStatus: "ContactFlowStatus",
    },
  },
  { additionalProperties: s.json() },
);
