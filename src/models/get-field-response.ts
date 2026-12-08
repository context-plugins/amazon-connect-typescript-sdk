import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldAttributesSchema, type FieldAttributes } from "./field-attributes.js";

export type GetFieldResponse = {
  /** Unique identifier of the field. */
  fieldId: string;
  /** Name of the field. */
  name: string;
  /** The Amazon Resource Name (ARN) of the field. */
  fieldArn: string;
  /** Description of the field. */
  description?: string;
  /** Type of the field. */
  type: string;
  /** Namespace of the field. */
  namespace: string;
  /**
   * A map of key-value pairs that represent tags on a resource. Tags are used to organize, track,
   * or control access for this resource.
   */
  tags?: Record<string, string>;
  /** Denotes whether or not the resource has been deleted. */
  deleted?: boolean;
  /** Timestamp at which the resource was created. */
  createdTime?: Date;
  /** Timestamp at which the resource was created or last modified. */
  lastModifiedTime?: Date;
  /** Exactly one member is set. */
  attributes?: FieldAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getFieldResponseSchema: Schema<GetFieldResponse> = s.object<GetFieldResponse>(
  {
    fieldId: s.string(),
    name: s.string(),
    fieldArn: s.string(),
    description: s.optional(s.string()),
    type: s.string(),
    namespace: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    deleted: s.optional(s.boolean()),
    createdTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
    attributes: s.optional(s.lazy(() => fieldAttributesSchema)),
  },
  { additionalProperties: s.json() },
);
