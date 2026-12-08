import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactInteractionTypeSchema, type ContactInteractionType } from "./contact-interaction-type.js";
import { evaluationFormLanguageSchema, type EvaluationFormLanguage } from "./evaluation-form-language.js";
import {
  statusEvaluationFormSearchSummarySchema,
  type StatusEvaluationFormSearchSummary,
} from "./status-evaluation-form-search-summary.js";

export type EvaluationFormSearchSummary = {
  /** The unique identifier for the evaluation form. */
  evaluationFormId: string;
  /** The Amazon Resource Name (ARN) for the evaluation form resource. */
  evaluationFormArn: string;
  /** The title of the evaluation form. */
  title: string;
  /** The status of the evaluation form. */
  status: StatusEvaluationFormSearchSummary;
  /** The description of the evaluation form. */
  description?: string;
  /** When the evaluation form was created. */
  createdTime: Date;
  /** Who created the evaluation form. */
  createdBy: string;
  /** When the evaluation form was last changed. */
  lastModifiedTime: Date;
  /** Who changed the evaluation form. */
  lastModifiedBy: string;
  /** When the evaluation format was last activated. */
  lastActivatedTime?: Date;
  /** The ID of user who last activated evaluation form. */
  lastActivatedBy?: string;
  /** Latest version of the evaluation form. */
  latestVersion: number;
  /** Active version of the evaluation form. */
  activeVersion?: number;
  /** Whether automated evaluation is enabled. */
  autoEvaluationEnabled?: boolean;
  /** The language of the evaluation form. */
  evaluationFormLanguage?: EvaluationFormLanguage;
  /** The contact interaction type for this evaluation form. */
  contactInteractionType?: ContactInteractionType;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /**
   * The AI version to use for the evaluation form. This specifies which AI model version is used
   * for automated evaluations.
   */
  aiVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormSearchSummarySchema: Schema<EvaluationFormSearchSummary> =
  s.object<EvaluationFormSearchSummary>(
    {
      evaluationFormId: s.string(),
      evaluationFormArn: s.string(),
      title: s.string(),
      status: statusEvaluationFormSearchSummarySchema,
      description: s.optional(s.string()),
      createdTime: s.dateTime(),
      createdBy: s.string(),
      lastModifiedTime: s.dateTime(),
      lastModifiedBy: s.string(),
      lastActivatedTime: s.optional(s.dateTime()),
      lastActivatedBy: s.optional(s.string()),
      latestVersion: s.int(),
      activeVersion: s.optional(s.int()),
      autoEvaluationEnabled: s.optional(s.boolean()),
      evaluationFormLanguage: s.optional(s.lazy(() => evaluationFormLanguageSchema)),
      contactInteractionType: s.optional(s.lazy(() => contactInteractionTypeSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      aiVersion: s.optional(s.string()),
      _keysMap: {
        evaluationFormId: "EvaluationFormId",
        evaluationFormArn: "EvaluationFormArn",
        title: "Title",
        status: "Status",
        description: "Description",
        createdTime: "CreatedTime",
        createdBy: "CreatedBy",
        lastModifiedTime: "LastModifiedTime",
        lastModifiedBy: "LastModifiedBy",
        lastActivatedTime: "LastActivatedTime",
        lastActivatedBy: "LastActivatedBy",
        latestVersion: "LatestVersion",
        activeVersion: "ActiveVersion",
        autoEvaluationEnabled: "AutoEvaluationEnabled",
        evaluationFormLanguage: "EvaluationFormLanguage",
        contactInteractionType: "ContactInteractionType",
        tags: "Tags",
        aiVersion: "AIVersion",
      },
    },
    { additionalProperties: s.json() },
  );
