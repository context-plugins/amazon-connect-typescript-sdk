import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { useCaseSchema, type UseCase } from "./use-case.js";

export type ListUseCasesResponse = {
  /** The use cases. */
  useCaseSummaryList?: UseCase[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUseCasesResponseSchema: Schema<ListUseCasesResponse> = s.object<ListUseCasesResponse>(
  {
    useCaseSummaryList: s.optional(s.array(s.lazy(() => useCaseSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      useCaseSummaryList: "UseCaseSummaryList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
