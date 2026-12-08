import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusViewSchema, type StatusView } from "./status-view.js";
import { typeViewSchema, type TypeView } from "./type-view.js";
import { viewContentSchema, type ViewContent } from "./view-content.js";

export type View = {
  /** The identifier of the view. */
  id?: string;
  /** The Amazon Resource Name (ARN) of the view. */
  arn?: string;
  /** The name of the view. */
  name?: string;
  /**
   * Indicates the view status as either SAVED or PUBLISHED. The PUBLISHED status will initiate
   * validation on the content.
   */
  status?: StatusView;
  /** The type of the view - CUSTOMER_MANAGED. */
  type?: TypeView;
  /** The description of the view. */
  description?: string;
  /** Current version of the view. */
  version?: number;
  /** The description of the version. */
  versionDescription?: string;
  content?: ViewContent;
  /** The tags associated with the view resource (not specific to view version). */
  tags?: Record<string, string>;
  /** The timestamp of when the view was created. */
  createdTime?: Date;
  /** Latest timestamp of the UpdateViewContent or CreateViewVersion operations. */
  lastModifiedTime?: Date;
  /** Indicates the checksum value of the latest published view content. */
  viewContentSha256?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const viewSchema: Schema<View> = s.object<View>(
  {
    id: s.optional(s.string()),
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusViewSchema)),
    type: s.optional(s.lazy(() => typeViewSchema)),
    description: s.optional(s.string()),
    version: s.optional(s.int()),
    versionDescription: s.optional(s.string()),
    content: s.optional(s.lazy(() => viewContentSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    createdTime: s.optional(s.dateTime()),
    lastModifiedTime: s.optional(s.dateTime()),
    viewContentSha256: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      arn: "Arn",
      name: "Name",
      status: "Status",
      type: "Type",
      description: "Description",
      version: "Version",
      versionDescription: "VersionDescription",
      content: "Content",
      tags: "Tags",
      createdTime: "CreatedTime",
      lastModifiedTime: "LastModifiedTime",
      viewContentSha256: "ViewContentSha256",
    },
  },
  { additionalProperties: s.json() },
);
