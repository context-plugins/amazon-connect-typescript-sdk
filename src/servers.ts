import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAmazonConnectServiceApplicationsApi: (subPath: string) => UrlTemplate;
  secondary: (subPath: string) => UrlTemplate;
  defaultAmazonConnectServiceCampaignsApi: (subPath: string) => UrlTemplate;
  defaultAmazonConnectServiceCaseRulesApi: (subPath: string) => UrlTemplate;
  tertiary: (subPath: string) => UrlTemplate;
  tertiaryAmazonConnectServiceOperationsApi: (subPath: string) => UrlTemplate;
  defaultAmazonConnectServiceParticipantApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://connect.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonConnectServiceApplicationsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://app-integrations.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  secondary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://profile.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonConnectServiceCampaignsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://connect-campaigns.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonConnectServiceCaseRulesApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://cases.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  tertiary: {
    baseUrl: s.of(s.defaulted(s.string(), "https://voiceid.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  tertiaryAmazonConnectServiceOperationsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://contact-lens.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAmazonConnectServiceParticipantApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://participant.connect.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAmazonConnectServiceApplicationsApi: resolveBaseUrl(
      defaultAmazonConnectServiceApplicationsApiServer(options),
    ),
    secondary: resolveBaseUrl(secondaryServer(options)),
    defaultAmazonConnectServiceCampaignsApi: resolveBaseUrl(
      defaultAmazonConnectServiceCampaignsApiServer(options),
    ),
    defaultAmazonConnectServiceCaseRulesApi: resolveBaseUrl(
      defaultAmazonConnectServiceCaseRulesApiServer(options),
    ),
    tertiary: resolveBaseUrl(tertiaryServer(options)),
    tertiaryAmazonConnectServiceOperationsApi: resolveBaseUrl(
      tertiaryAmazonConnectServiceOperationsApiServer(options),
    ),
    defaultAmazonConnectServiceParticipantApi: resolveBaseUrl(
      defaultAmazonConnectServiceParticipantApiServer(options),
    ),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAmazonConnectServiceApplicationsApi: (subPath) => ({
      baseUrl: base.defaultAmazonConnectServiceApplicationsApi,
      subPath,
    }),
    secondary: (subPath) => ({ baseUrl: base.secondary, subPath }),
    defaultAmazonConnectServiceCampaignsApi: (subPath) => ({
      baseUrl: base.defaultAmazonConnectServiceCampaignsApi,
      subPath,
    }),
    defaultAmazonConnectServiceCaseRulesApi: (subPath) => ({
      baseUrl: base.defaultAmazonConnectServiceCaseRulesApi,
      subPath,
    }),
    tertiary: (subPath) => ({ baseUrl: base.tertiary, subPath }),
    tertiaryAmazonConnectServiceOperationsApi: (subPath) => ({
      baseUrl: base.tertiaryAmazonConnectServiceOperationsApi,
      subPath,
    }),
    defaultAmazonConnectServiceParticipantApi: (subPath) => ({
      baseUrl: base.defaultAmazonConnectServiceParticipantApi,
      subPath,
    }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function defaultAmazonConnectServiceApplicationsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonConnectServiceApplicationsApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonConnectServiceApplicationsApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonConnectServiceApplicationsApi.region.decode(
        options.serverOptions?.defaultAmazonConnectServiceApplicationsApi?.region,
      ),
    },
  };
}

function secondaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.secondary.baseUrl.decode(options.serverOptions?.secondary?.baseUrl),
    variables: { region: serverSchemas.secondary.region.decode(options.serverOptions?.secondary?.region) },
  };
}

function defaultAmazonConnectServiceCampaignsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonConnectServiceCampaignsApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonConnectServiceCampaignsApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonConnectServiceCampaignsApi.region.decode(
        options.serverOptions?.defaultAmazonConnectServiceCampaignsApi?.region,
      ),
    },
  };
}

function defaultAmazonConnectServiceCaseRulesApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonConnectServiceCaseRulesApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonConnectServiceCaseRulesApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonConnectServiceCaseRulesApi.region.decode(
        options.serverOptions?.defaultAmazonConnectServiceCaseRulesApi?.region,
      ),
    },
  };
}

function tertiaryServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.tertiary.baseUrl.decode(options.serverOptions?.tertiary?.baseUrl),
    variables: { region: serverSchemas.tertiary.region.decode(options.serverOptions?.tertiary?.region) },
  };
}

function tertiaryAmazonConnectServiceOperationsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.tertiaryAmazonConnectServiceOperationsApi.baseUrl.decode(
      options.serverOptions?.tertiaryAmazonConnectServiceOperationsApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.tertiaryAmazonConnectServiceOperationsApi.region.decode(
        options.serverOptions?.tertiaryAmazonConnectServiceOperationsApi?.region,
      ),
    },
  };
}

function defaultAmazonConnectServiceParticipantApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAmazonConnectServiceParticipantApi.baseUrl.decode(
      options.serverOptions?.defaultAmazonConnectServiceParticipantApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAmazonConnectServiceParticipantApi.region.decode(
        options.serverOptions?.defaultAmazonConnectServiceParticipantApi?.region,
      ),
    },
  };
}
