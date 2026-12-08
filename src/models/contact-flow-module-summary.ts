import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateActiveSchema, type StateActive } from "./state-active.js";

export type ContactFlowModuleSummary = {
  /** The identifier of the flow module. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the flow module. */
  arn?: string;
  /** The name of the flow module. */
  name?: string;
  /** The type of flow module. */
  state?: StateActive;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactFlowModuleSummarySchema: Schema<ContactFlowModuleSummary> =
  s.object<ContactFlowModuleSummary>(
    {
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      name: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateActiveSchema)),
      _keysMap: {
        id: "Id",
        arn: "Arn",
        name: "Name",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
