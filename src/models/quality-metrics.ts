import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentQualityMetricsSchema, type AgentQualityMetrics } from "./agent-quality-metrics.js";
import { customerQualityMetricsSchema, type CustomerQualityMetrics } from "./customer-quality-metrics.js";

export type QualityMetrics = {
  agent?: AgentQualityMetrics;
  customer?: CustomerQualityMetrics;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const qualityMetricsSchema: Schema<QualityMetrics> = s.object<QualityMetrics>(
  {
    agent: s.optional(s.lazy(() => agentQualityMetricsSchema)),
    customer: s.optional(s.lazy(() => customerQualityMetricsSchema)),
    _keysMap: {
      agent: "Agent",
      customer: "Customer",
    },
  },
  { additionalProperties: s.json() },
);
