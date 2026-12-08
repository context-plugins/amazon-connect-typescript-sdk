import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * PENDING The first status after configuration a rule-based matching rule. If it is an existing
 * domain, the rule-based Identity Resolution waits one hour before creating the matching rule. If
 * it is a new domain, the system will skip the PENDING stage. IN_PROGRESS The system is creating
 * the rule-based matching rule. Under this status, the system is evaluating the existing data and
 * you can no longer change the Rule-based matching configuration. ACTIVE The rule is ready to use.
 * You can change the rule a day after the status is in ACTIVE.
 */
export const StatusAmazonConnectServiceDomainApi = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Active: "ACTIVE",
} as const;
export type StatusAmazonConnectServiceDomainApi =
  | (typeof StatusAmazonConnectServiceDomainApi)[keyof typeof StatusAmazonConnectServiceDomainApi]
  | (string & {});

export const statusAmazonConnectServiceDomainApiSchema: EnumSchema<StatusAmazonConnectServiceDomainApi> =
  s.enumOf<StatusAmazonConnectServiceDomainApi>(StatusAmazonConnectServiceDomainApi);
