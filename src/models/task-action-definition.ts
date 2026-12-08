import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceSchema, type Reference } from "./reference.js";

export type TaskActionDefinition = {
  /**
   * The name. Supports variable injection. For more information, see JSONPath reference in the
   * Connect Customer Administrators Guide.
   */
  name: string;
  /**
   * The description. Supports variable injection. For more information, see JSONPath reference in
   * the Connect Customer Administrators Guide.
   */
  description?: string;
  /** The identifier of the flow. */
  contactFlowId: string;
  /**
   * Information about the reference when the referenceType is URL. Otherwise, null. (Supports
   * variable injection in the Value field.)
   */
  references?: Record<string, Reference>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const taskActionDefinitionSchema: Schema<TaskActionDefinition> = s.object<TaskActionDefinition>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    contactFlowId: s.string(),
    references: s.optional(
      s.record(
        s.string(),
        s.lazy(() => referenceSchema),
      ),
    ),
    _keysMap: {
      name: "Name",
      description: "Description",
      contactFlowId: "ContactFlowId",
      references: "References",
    },
  },
  { additionalProperties: s.json() },
);
