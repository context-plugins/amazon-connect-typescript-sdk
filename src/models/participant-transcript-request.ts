import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scanDirectionSchema, type ScanDirection } from "./scan-direction.js";
import {
  sortOrderAmazonConnectServiceParticipantApiSchema,
  type SortOrderAmazonConnectServiceParticipantApi,
} from "./sort-order-amazon-connect-service-participant-api.js";
import { startPositionSchema, type StartPosition } from "./start-position.js";

export type ParticipantTranscriptRequest = {
  /** The contactId from the current contact chain for which transcript is needed. */
  contactId?: string;
  /** The maximum number of results to return in the page. Default: 10. */
  maxResults?: number;
  /**
   * The pagination token. Use the value returned previously in the next subsequent request to
   * retrieve the next set of results.
   */
  nextToken?: string;
  /**
   * The direction from StartPosition from which to retrieve message. Default: BACKWARD when no
   * StartPosition is provided, FORWARD with StartPosition.
   */
  scanDirection?: ScanDirection;
  /** The sort order for the records. Default: DESCENDING. */
  sortOrder?: SortOrderAmazonConnectServiceParticipantApi;
  startPosition?: StartPosition;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantTranscriptRequestSchema: Schema<ParticipantTranscriptRequest> =
  s.object<ParticipantTranscriptRequest>(
    {
      contactId: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      scanDirection: s.optional(s.lazy(() => scanDirectionSchema)),
      sortOrder: s.optional(s.lazy(() => sortOrderAmazonConnectServiceParticipantApiSchema)),
      startPosition: s.optional(s.lazy(() => startPositionSchema)),
      _keysMap: {
        contactId: "ContactId",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        scanDirection: "ScanDirection",
        sortOrder: "SortOrder",
        startPosition: "StartPosition",
      },
    },
    { additionalProperties: s.json() },
  );
