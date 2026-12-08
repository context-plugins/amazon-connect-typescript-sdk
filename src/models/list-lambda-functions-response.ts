import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListLambdaFunctionsResponse = {
  /** The Lambdafunction ARNs associated with the specified instance. */
  lambdaFunctions?: string[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLambdaFunctionsResponseSchema: Schema<ListLambdaFunctionsResponse> =
  s.object<ListLambdaFunctionsResponse>(
    {
      lambdaFunctions: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        lambdaFunctions: "LambdaFunctions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
