import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSegmentEstimateResponse = {
  /** The unique name of the domain. */
  domainName?: string;
  /**
   * A unique identifier for the resource. The value can be passed to GetSegmentEstimate to retrieve
   * the result of segment estimate status.
   */
  estimateId?: string;
  /** The status code for the response. */
  statusCode?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSegmentEstimateResponseSchema: Schema<CreateSegmentEstimateResponse> =
  s.object<CreateSegmentEstimateResponse>(
    {
      domainName: s.optional(s.string()),
      estimateId: s.optional(s.string()),
      statusCode: s.optional(s.int()),
      _keysMap: {
        domainName: "DomainName",
        estimateId: "EstimateId",
        statusCode: "StatusCode",
      },
    },
    { additionalProperties: s.json() },
  );
