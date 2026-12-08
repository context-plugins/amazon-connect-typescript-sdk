import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { applicationTypeSchema, type ApplicationType } from "./application-type.js";

export type ApplicationSummary = {
  /** The Amazon Resource Name (ARN) of the Application. */
  arn?: string;
  /** A unique identifier for the Application. */
  id?: string;
  /** The name of the application. */
  name?: string;
  /** The namespace of the application. */
  namespace?: string;
  /** The time when the application was created. */
  createdTime?: Date;
  /** The time when the application was last modified. */
  lastModifiedTime?: Date;
  /** The Amazon Web Services Region where the application was last modified. */
  lastModifiedRegion?: string;
  /** Indicates whether the application is a service. */
  isService?: boolean;
  /** The type of application. */
  applicationType?: ApplicationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationSummarySchema: Schema<ApplicationSummary> = s.object<ApplicationSummary>(
  {
    arn: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    namespace: s.optional(s.string()),
    createdTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
    lastModifiedRegion: s.optional(s.string()),
    isService: s.optional(s.boolean()),
    applicationType: s.optional(s.lazy(() => applicationTypeSchema)),
    _keysMap: {
      arn: "Arn",
      id: "Id",
      name: "Name",
      namespace: "Namespace",
      createdTime: "CreatedTime",
      lastModifiedTime: "LastModifiedTime",
      lastModifiedRegion: "LastModifiedRegion",
      isService: "IsService",
      applicationType: "ApplicationType",
    },
  },
  { additionalProperties: s.json() },
);
