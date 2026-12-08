import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { taskTemplateMetadataSchema, type TaskTemplateMetadata } from "./task-template-metadata.js";

export type ListTaskTemplatesResponse = {
  /** Provides details about a list of task templates belonging to an instance. */
  taskTemplates?: TaskTemplateMetadata[];
  /**
   * If there are additional results, this is the token for the next set of results. This is always
   * returned as a null in the response.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTaskTemplatesResponseSchema: Schema<ListTaskTemplatesResponse> =
  s.object<ListTaskTemplatesResponse>(
    {
      taskTemplates: s.optional(s.array(s.lazy(() => taskTemplateMetadataSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        taskTemplates: "TaskTemplates",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
