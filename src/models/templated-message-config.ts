import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { templateAttributesSchema, type TemplateAttributes } from "./template-attributes.js";

export type TemplatedMessageConfig = {
  /**
   * The identifier of the knowledge base. Can be either the ID or the ARN. URLs cannot contain the
   * ARN.
   */
  knowledgeBaseId: string;
  /** The identifier of the message template Id. */
  messageTemplateId: string;
  templateAttributes: TemplateAttributes;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templatedMessageConfigSchema: Schema<TemplatedMessageConfig> = s.object<TemplatedMessageConfig>(
  {
    knowledgeBaseId: s.string(),
    messageTemplateId: s.string(),
    templateAttributes: templateAttributesSchema,
    _keysMap: {
      knowledgeBaseId: "KnowledgeBaseId",
      messageTemplateId: "MessageTemplateId",
      templateAttributes: "TemplateAttributes",
    },
  },
  { additionalProperties: s.json() },
);
