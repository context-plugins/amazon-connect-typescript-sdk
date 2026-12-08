import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { previewSchema, type Preview } from "./preview.js";

export type AgentFirst = {
  preview?: Preview;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentFirstSchema: Schema<AgentFirst> = s.object<AgentFirst>(
  {
    preview: s.optional(s.lazy(() => previewSchema)),
    _keysMap: {
      preview: "Preview",
    },
  },
  { additionalProperties: s.json() },
);
