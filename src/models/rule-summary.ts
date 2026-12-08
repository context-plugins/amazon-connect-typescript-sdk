import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSummarySchema, type ActionSummary } from "./action-summary.js";
import { eventSourceNameSchema, type EventSourceName } from "./event-source-name.js";
import { publishStatusSchema, type PublishStatus } from "./publish-status.js";
import { ruleCapabilityTierSchema, type RuleCapabilityTier } from "./rule-capability-tier.js";

export type RuleSummary = {
  /** The name of the rule. */
  name: string;
  /** A unique identifier for the rule. */
  ruleId: string;
  /** The Amazon Resource Name (ARN) of the rule. */
  ruleArn: string;
  /** The name of the event source. */
  eventSourceName: EventSourceName;
  /** The publish status of the rule. */
  publishStatus: PublishStatus;
  /**
   * The list of capability tiers associated with the rule. Used for categorizing rules by
   * capability (for example, GenerativeAI).
   */
  ruleCapabilityTiers?: RuleCapabilityTier[];
  /** A list of ActionTypes associated with a rule. */
  actionSummaries: ActionSummary[];
  /** The timestamp for when the rule was created. */
  createdTime: Date;
  /** The timestamp for when the rule was last updated. */
  lastUpdatedTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleSummarySchema: Schema<RuleSummary> = s.object<RuleSummary>(
  {
    name: s.string(),
    ruleId: s.string(),
    ruleArn: s.string(),
    eventSourceName: eventSourceNameSchema,
    publishStatus: publishStatusSchema,
    ruleCapabilityTiers: s.optional(s.array(s.lazy(() => ruleCapabilityTierSchema))),
    actionSummaries: s.array(s.lazy(() => actionSummarySchema)),
    createdTime: s.dateTime(),
    lastUpdatedTime: s.dateTime(),
    _keysMap: {
      name: "Name",
      ruleId: "RuleId",
      ruleArn: "RuleArn",
      eventSourceName: "EventSourceName",
      publishStatus: "PublishStatus",
      ruleCapabilityTiers: "RuleCapabilityTiers",
      actionSummaries: "ActionSummaries",
      createdTime: "CreatedTime",
      lastUpdatedTime: "LastUpdatedTime",
    },
  },
  { additionalProperties: s.json() },
);
