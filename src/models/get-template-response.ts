import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { layoutConfigurationSchema, type LayoutConfiguration } from "./layout-configuration.js";
import { requiredFieldSchema, type RequiredField } from "./required-field.js";
import {
  tagPropagationConfigurationSchema,
  type TagPropagationConfiguration,
} from "./tag-propagation-configuration.js";
import { templateRuleSchema, type TemplateRule } from "./template-rule.js";

export type GetTemplateResponse = {
  /** A unique identifier of a template. */
  templateId: string;
  /** The Amazon Resource Name (ARN) of the template. */
  templateArn: string;
  /** The name of the template. */
  name: string;
  /** A brief description of the template. */
  description?: string;
  layoutConfiguration?: LayoutConfiguration;
  /**
   * A list of fields that must contain a value for a case to be successfully created with this
   * template.
   */
  requiredFields?: RequiredField[];
  /**
   * A map of key-value pairs that represent tags on a resource. Tags are used to organize, track,
   * or control access for this resource.
   */
  tags?: Record<string, string>;
  /** The status of the template. */
  status: string;
  /** Denotes whether or not the resource has been deleted. */
  deleted?: boolean;
  /** Timestamp at which the resource was created. */
  createdTime?: Date;
  /** Timestamp at which the resource was created or last modified. */
  lastModifiedTime?: Date;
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

export const getTemplateResponseSchema: Schema<GetTemplateResponse> = s.object<GetTemplateResponse>(
  {
    templateId: s.string(),
    templateArn: s.string(),
    name: s.string(),
    description: s.optional(s.string()),
    layoutConfiguration: s.optional(s.lazy(() => layoutConfigurationSchema)),
    requiredFields: s.optional(s.array(s.lazy(() => requiredFieldSchema))),
    tags: s.optional(s.record(s.string(), s.string())),
    status: s.string(),
    deleted: s.optional(s.boolean()),
    createdTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
    rules: s.optional(s.array(s.lazy(() => templateRuleSchema))),
    tagPropagationConfigurations: s.optional(s.array(s.lazy(() => tagPropagationConfigurationSchema))),
  },
  { additionalProperties: s.json() },
);
