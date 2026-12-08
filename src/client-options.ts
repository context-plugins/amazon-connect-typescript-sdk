import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * AWS Signature Version 4. The Authorization header carries an AWS4-HMAC-SHA256 signature over
   * the canonical request, with X-Amz-Date (and X-Amz-Security-Token for temporary credentials).
   * Not a bearer token.
   *
   * @remarks
   * Unset, it is read from `AMAZON_CONNECT_SIGV4`.
   */
  readonly sigv4?: SecretProvider | undefined;
};

type ServerOptions = {
  readonly serverOptions?: {
    default?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    defaultAmazonConnectServiceApplicationsApi?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    secondary?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    defaultAmazonConnectServiceCampaignsApi?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    defaultAmazonConnectServiceCaseRulesApi?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    tertiary?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    tertiaryAmazonConnectServiceOperationsApi?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
    defaultAmazonConnectServiceParticipantApi?: {
      baseUrl?: string;
      /** @default "us-east-1" */
      region?: string;
    };
  };
};
