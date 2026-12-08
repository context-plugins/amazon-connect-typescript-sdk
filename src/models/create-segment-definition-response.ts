import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSegmentDefinitionResponse = {
  /** The name of the segment definition. */
  segmentDefinitionName: string;
  /** The display name of the segment definition. */
  displayName?: string;
  /** The description of the segment definition. */
  description?: string;
  /** The timestamp of when the segment definition was created. */
  createdAt?: Date;
  /** The arn of the segment definition. */
  segmentDefinitionArn?: string;
  /** The tags used to organize, track, or control access for this resource. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSegmentDefinitionResponseSchema: Schema<CreateSegmentDefinitionResponse> =
  s.object<CreateSegmentDefinitionResponse>(
    {
      segmentDefinitionName: s.string(),
      displayName: s.optional(s.string()),
      description: s.optional(s.string()),
      createdAt: s.optional(s.dateTime()),
      segmentDefinitionArn: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        segmentDefinitionName: "SegmentDefinitionName",
        displayName: "DisplayName",
        description: "Description",
        createdAt: "CreatedAt",
        segmentDefinitionArn: "SegmentDefinitionArn",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
