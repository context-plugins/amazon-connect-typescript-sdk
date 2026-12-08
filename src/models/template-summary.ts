import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tagPropagationConfigurationSchema,
  type TagPropagationConfiguration,
} from "./tag-propagation-configuration.js";

export type TemplateSummary = {
  /** The unique identifier for the template. */
  templateId: string;
  /** The Amazon Resource Name (ARN) of the template. */
  templateArn: string;
  /** The template name. */
  name: string;
  /** The status of the template. */
  status: string;
  /**
   * Defines tag propagation configuration for resources created within a domain. Tags specified
   * here will be automatically applied to resources being created for the specified resource type.
   */
  tagPropagationConfigurations?: TagPropagationConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateSummarySchema: Schema<TemplateSummary> = s.object<TemplateSummary>(
  {
    templateId: s.string(),
    templateArn: s.string(),
    name: s.string(),
    status: s.string(),
    tagPropagationConfigurations: s.optional(s.array(s.lazy(() => tagPropagationConfigurationSchema))),
  },
  { additionalProperties: s.json() },
);
