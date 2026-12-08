import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attachedFilesConfigurationSummarySchema,
  type AttachedFilesConfigurationSummary,
} from "./attached-files-configuration-summary.js";

export type ListAttachedFilesConfigurationsResponse = {
  /** Information about the attached files configurations. */
  attachedFilesConfigurations?: AttachedFilesConfigurationSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAttachedFilesConfigurationsResponseSchema: Schema<ListAttachedFilesConfigurationsResponse> =
  s.object<ListAttachedFilesConfigurationsResponse>(
    {
      attachedFilesConfigurations: s.optional(s.array(s.lazy(() => attachedFilesConfigurationSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        attachedFilesConfigurations: "AttachedFilesConfigurations",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
