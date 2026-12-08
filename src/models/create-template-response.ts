import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateTemplateResponse = {
  /** A unique identifier of a template. */
  templateId: string;
  /** The Amazon Resource Name (ARN) of the newly created template. */
  templateArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTemplateResponseSchema: Schema<CreateTemplateResponse> = s.object<CreateTemplateResponse>(
  {
    templateId: s.string(),
    templateArn: s.string(),
  },
  { additionalProperties: s.json() },
);
