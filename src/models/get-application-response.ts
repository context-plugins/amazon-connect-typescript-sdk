import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationConfigSchema, type ApplicationConfig } from "./application-config.js";
import { applicationSourceConfigSchema, type ApplicationSourceConfig } from "./application-source-config.js";
import { applicationTypeSchema, type ApplicationType } from "./application-type.js";
import { authConfigSchema, type AuthConfig } from "./auth-config.js";
import { iframeConfigSchema, type IframeConfig } from "./iframe-config.js";
import { publicationSchema, type Publication } from "./publication.js";
import { subscriptionSchema, type Subscription } from "./subscription.js";

export type GetApplicationResponse = {
  /** The Amazon Resource Name (ARN) of the Application. */
  arn?: string;
  /** A unique identifier for the Application. */
  id?: string;
  /** The name of the application. */
  name?: string;
  /** The namespace of the application. */
  namespace?: string;
  /** The description of the application. */
  description?: string;
  applicationSourceConfig?: ApplicationSourceConfig;
  /** The events that the application subscribes. */
  subscriptions?: Subscription[];
  /** The events that the application publishes. */
  publications?: Publication[];
  /** The created time of the Application. */
  createdTime?: Date;
  /** The last modified time of the Application. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where the application was last modified. */
  lastModifiedRegion?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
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

export const getApplicationResponseSchema: Schema<GetApplicationResponse> = s.object<GetApplicationResponse>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    namespace: s.optional(s.string()),
    description: s.optional(s.string()),
    applicationSourceConfig: s.optional(s.lazy(() => applicationSourceConfigSchema)),
    subscriptions: s.optional(s.array(s.lazy(() => subscriptionSchema))),
    publications: s.optional(s.array(s.lazy(() => publicationSchema))),
    createdTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    permissions: s.optional(s.array(s.string())),
    isService: s.optional(s.boolean()),
    initializationTimeout: s.optional(s.int()),
    applicationConfig: s.optional(s.lazy(() => applicationConfigSchema)),
    iframeConfig: s.optional(s.lazy(() => iframeConfigSchema)),
    applicationType: s.optional(s.lazy(() => applicationTypeSchema)),
    authConfig: s.optional(s.lazy(() => authConfigSchema)),
    _keysMap: {
      arn: "Arn",
      id: "Id",
      name: "Name",
      namespace: "Namespace",
      description: "Description",
      applicationSourceConfig: "ApplicationSourceConfig",
      subscriptions: "Subscriptions",
      publications: "Publications",
      createdTime: "CreatedTime",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
      tags: "Tags",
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
