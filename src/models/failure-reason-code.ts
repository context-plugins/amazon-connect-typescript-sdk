import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Reason code for the failure. */
export const FailureReasonCode = {
  InvalidAttributeKey: "INVALID_ATTRIBUTE_KEY",
  InvalidCustomerEndpoint: "INVALID_CUSTOMER_ENDPOINT",
  InvalidSystemEndpoint: "INVALID_SYSTEM_ENDPOINT",
  InvalidQueue: "INVALID_QUEUE",
  InvalidOutboundStrategy: "INVALID_OUTBOUND_STRATEGY",
  MissingCampaign: "MISSING_CAMPAIGN",
  MissingCustomerEndpoint: "MISSING_CUSTOMER_ENDPOINT",
  MissingQueueIdAndSystemEndpoint: "MISSING_QUEUE_ID_AND_SYSTEM_ENDPOINT",
  RequestThrottled: "REQUEST_THROTTLED",
  IdempotencyException: "IDEMPOTENCY_EXCEPTION",
  InternalError: "INTERNAL_ERROR",
} as const;
export type FailureReasonCode = (typeof FailureReasonCode)[keyof typeof FailureReasonCode] | (string & {});

export const failureReasonCodeSchema: EnumSchema<FailureReasonCode> =
  s.enumOf<FailureReasonCode>(FailureReasonCode);
