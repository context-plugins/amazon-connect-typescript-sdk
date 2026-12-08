import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldsConfigurationSchema, type FieldsConfiguration } from "./fields-configuration.js";
import {
  relatedItemsConfigurationSchema,
  type RelatedItemsConfiguration,
} from "./related-items-configuration.js";
import { userUnionSchema, type UserUnion } from "./user-union.js";

export type DomainsCasesMergeRequest = {
  /**
   * The unique identifier of the secondary case to merge into the primary case. The secondary case
   * is closed when the merge finishes. Specify exactly one case ID.
   */
  secondaryCaseIds: string[];
  /**
   * The fields whose values to take from the secondary case. You can only merge custom fields and
   * the following system fields: assigned_queue, assigned_user, summary, and case_reason. If you
   * select any other system field, the request fails with a ValidationException. For each field
   * that can be merged, the merge works as follows: If you select the field, the primary case gets
   * the secondary case's value. If the secondary case's value is empty, the primary case's value is
   * cleared. If you don't select the field and the primary case has a value for it, the primary
   * case keeps its value. If you don't sel
   */
  fieldsConfiguration?: FieldsConfiguration[];
  relatedItemsConfiguration?: RelatedItemsConfiguration;
  /** Exactly one member is set. */
  performedBy?: UserUnion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsCasesMergeRequestSchema: Schema<DomainsCasesMergeRequest> =
  s.object<DomainsCasesMergeRequest>(
    {
      secondaryCaseIds: s.array(s.string()),
      fieldsConfiguration: s.optional(s.array(s.lazy(() => fieldsConfigurationSchema))),
      relatedItemsConfiguration: s.optional(s.lazy(() => relatedItemsConfigurationSchema)),
      performedBy: s.optional(s.lazy(() => userUnionSchema)),
    },
    { additionalProperties: s.json() },
  );
