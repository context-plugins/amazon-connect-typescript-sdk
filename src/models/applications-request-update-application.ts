import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationConfigSchema, type ApplicationConfig } from "./application-config.js";
import { applicationSourceConfigSchema, type ApplicationSourceConfig } from "./application-source-config.js";
import { applicationTypeSchema, type ApplicationType } from "./application-type.js";
import { authConfigSchema, type AuthConfig } from "./auth-config.js";
import { iframeConfigSchema, type IframeConfig } from "./iframe-config.js";
import { publicationSchema, type Publication } from "./publication.js";
import { subscriptionSchema, type Subscription } from "./subscription.js";

export type ApplicationsRequestUpdateApplication = {
  /** The name of the application. */
  name?: string;
  /** The description of the application. */
  description?: string;
  applicationSourceConfig?: ApplicationSourceConfig;
  /** The events that the application subscribes. */
  subscriptions?: Subscription[];
  /** The events that the application publishes. */
  publications?: Publication[];
  /** The configuration of events or requests that the application has access to. */
  permissions?: string[];
  /** Indicates whether the application is a service. */
  isService?: boolean;
  /** The maximum time in milliseconds allowed to establish a connection with the workspace. */
  initializationTimeout?: number;
  applicationConfig?: ApplicationConfig;
  iframeConfig?: IframeConfig;
  /** The type of application. */
  applicationType?: ApplicationType;
  authConfig?: AuthConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationsRequestUpdateApplicationSchema: Schema<ApplicationsRequestUpdateApplication> =
  s.object<ApplicationsRequestUpdateApplication>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      applicationSourceConfig: s.optional(s.lazy(() => applicationSourceConfigSchema)),
      subscriptions: s.optional(s.array(s.lazy(() => subscriptionSchema))),
      publications: s.optional(s.array(s.lazy(() => publicationSchema))),
      permissions: s.optional(s.array(s.string())),
      isService: s.optional(s.boolean()),
      initializationTimeout: s.optional(s.int()),
      applicationConfig: s.optional(s.lazy(() => applicationConfigSchema)),
      iframeConfig: s.optional(s.lazy(() => iframeConfigSchema)),
      applicationType: s.optional(s.lazy(() => applicationTypeSchema)),
      authConfig: s.optional(s.lazy(() => authConfigSchema)),
      _keysMap: {
        name: "Name",
        description: "Description",
        applicationSourceConfig: "ApplicationSourceConfig",
        subscriptions: "Subscriptions",
        publications: "Publications",
        permissions: "Permissions",
        isService: "IsService",
        initializationTimeout: "InitializationTimeout",
        applicationConfig: "ApplicationConfig",
        iframeConfig: "IframeConfig",
        applicationType: "ApplicationType",
        authConfig: "AuthConfig",
      },
    },
    { additionalProperties: s.json() },
  );
