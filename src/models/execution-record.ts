import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusExecutionRecordSchema, type StatusExecutionRecord } from "./status-execution-record.js";

export type ExecutionRecord = {
  /** The identifier of the execution record. */
  observationId?: string;
  /** The status of the action execution. */
  status?: StatusExecutionRecord;
  /** The timestamp when the action was executed. */
  timestamp?: Date;
  /** The details of the executed record. */
  record?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const executionRecordSchema: Schema<ExecutionRecord> = s.object<ExecutionRecord>(
  {
    observationId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusExecutionRecordSchema)),
    timestamp: s.optional(s.dateTime()),
    record: s.optional(s.string()),
    _keysMap: {
      observationId: "ObservationId",
      status: "Status",
      timestamp: "Timestamp",
      record: "Record",
    },
  },
  { additionalProperties: s.json() },
);
