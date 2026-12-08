import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { layoutConfigurationSchema, type LayoutConfiguration } from "./layout-configuration.js";
import { requiredFieldSchema, type RequiredField } from "./required-field.js";
import {
  tagPropagationConfigurationSchema,
  type TagPropagationConfiguration,
} from "./tag-propagation-configuration.js";
import { templateRuleSchema, type TemplateRule } from "./template-rule.js";

export type DomainsTemplatesRequestUpdateTemplate = {
  /** The name of the template. It must be unique per domain. */
  name?: string;
  /** A brief description of the template. */
  description?: string;
  layoutConfiguration?: LayoutConfiguration;
  /**
   * A list of fields that must contain a value for a case to be successfully created with this
   * template. To require a Customer Profile when creating cases, include customer_id in this list.
   * If customer_id is omitted, the Customer Profile field is optional and can be added, changed, or
   * removed after case creation.
   */
  requiredFields?: RequiredField[];
  /** The status of the template. */
  status?: string;
  /** A list of case rules (also known as case field conditions) on a template. */
  rules?: TemplateRule[];
  /**
   * Defines tag propagation configuration for resources created within a domain. Tags specified
   * here will be automatically applied to resources being created for the specified resource type.
   */
  tagPropagationConfigurations?: TagPropagationConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainsTemplatesRequestUpdateTemplateSchema: Schema<DomainsTemplatesRequestUpdateTemplate> =
  s.object<DomainsTemplatesRequestUpdateTemplate>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      layoutConfiguration: s.optional(s.lazy(() => layoutConfigurationSchema)),
      requiredFields: s.optional(s.array(s.lazy(() => requiredFieldSchema))),
      status: s.optional(s.string()),
      rules: s.optional(s.array(s.lazy(() => templateRuleSchema))),
      tagPropagationConfigurations: s.optional(s.array(s.lazy(() => tagPropagationConfigurationSchema))),
    },
    { additionalProperties: s.json() },
  );
