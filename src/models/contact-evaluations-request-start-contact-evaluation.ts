import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  autoEvaluationConfigurationSchema,
  type AutoEvaluationConfiguration,
} from "./auto-evaluation-configuration.js";

export type ContactEvaluationsRequestStartContactEvaluation = {
  /** The identifier of the contact in this instance of Connect Customer. */
  contactId: string;
  /** The unique identifier for the evaluation form. */
  evaluationFormId: string;
  autoEvaluationConfiguration?: AutoEvaluationConfiguration;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const contactEvaluationsRequestStartContactEvaluationSchema: Schema<ContactEvaluationsRequestStartContactEvaluation> =
  s.object<ContactEvaluationsRequestStartContactEvaluation>(
    {
      contactId: s.string(),
      evaluationFormId: s.string(),
      autoEvaluationConfiguration: s.optional(s.lazy(() => autoEvaluationConfigurationSchema)),
      clientToken: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        contactId: "ContactId",
        evaluationFormId: "EvaluationFormId",
        autoEvaluationConfiguration: "AutoEvaluationConfiguration",
        clientToken: "ClientToken",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
