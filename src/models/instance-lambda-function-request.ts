import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceLambdaFunctionRequest = {
  /**
   * The Amazon Resource Name (ARN) for the Lambda function being associated. Maximum number of
   * characters allowed is 140.
   */
  functionArn: string;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceLambdaFunctionRequestSchema: Schema<InstanceLambdaFunctionRequest> =
  s.object<InstanceLambdaFunctionRequest>(
    {
      functionArn: s.string(),
      clientToken: s.optional(s.string()),
      _keysMap: {
        functionArn: "FunctionArn",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
