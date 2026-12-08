import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  createNotificationResponseSchema,
  type CreateNotificationResponse,
} from "../models/create-notification-response.js";
import {
  describeNotificationResponseSchema,
  type DescribeNotificationResponse,
} from "../models/describe-notification-response.js";
import {
  duplicateResourceExceptionSchema,
  type DuplicateResourceException,
} from "../models/duplicate-resource-exception.js";
import {
  internalServiceExceptionSchema,
  type InternalServiceException,
} from "../models/internal-service-exception.js";
import {
  invalidParameterExceptionSchema,
  type InvalidParameterException,
} from "../models/invalid-parameter-exception.js";
import {
  listNotificationsResponseSchema,
  type ListNotificationsResponse,
} from "../models/list-notifications-response.js";
import {
  listUserNotificationsResponseSchema,
  type ListUserNotificationsResponse,
} from "../models/list-user-notifications-response.js";
import {
  notificationsRequestUpdateNotificationContentSchema,
  type NotificationsRequestUpdateNotificationContent,
} from "../models/notifications-request-update-notification-content.js";
import { notificationsRequestSchema, type NotificationsRequest } from "../models/notifications-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  usersNotificationsNotificationIdRequestSchema,
  type UsersNotificationsNotificationIdRequest,
} from "../models/users-notifications-notification-id-request.js";
import type { Servers } from "../servers.js";

export class Notifications {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Notification
   *
   * @remarks
   * Creates a new notification to be delivered to specified recipients. Notifications can include
   * localized content with links, and an optional expiration time. Recipients can be specified as
   * individual user ARNs or instance ARNs to target all users in an instance.
   *
   * @returns Success
   *
   * @throws {@link Notifications.CreateNotificationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createNotification(
    request: Notifications.CreateNotificationRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateNotificationResponse, Notifications.CreateNotificationError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/notifications/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => notificationsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createNotificationResponseSchema },
        errorFactory: Notifications.CreateNotificationError,
      },
      options,
    );
  }

  /**
   * Delete Notification
   *
   * @remarks
   * Deletes a notification. Once deleted, the notification is no longer visible to all users and
   * cannot be managed through the Admin Website or APIs.
   *
   * @returns Success
   *
   * @throws {@link Notifications.DeleteNotificationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteNotification(
    request: Notifications.DeleteNotificationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Notifications.DeleteNotificationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/notifications/{InstanceId}/{NotificationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "NotificationId", value: request.notificationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Notifications.DeleteNotificationError,
      },
      options,
    );
  }

  /**
   * Describe Notification
   *
   * @remarks
   * Retrieves detailed information about a specific notification, including its content, priority,
   * recipients, and metadata.
   *
   * @returns Success
   *
   * @throws {@link Notifications.DescribeNotificationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeNotification(
    request: Notifications.DescribeNotificationRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeNotificationResponse, Notifications.DescribeNotificationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/notifications/{InstanceId}/{NotificationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "NotificationId", value: request.notificationId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeNotificationResponseSchema },
        errorFactory: Notifications.DescribeNotificationError,
      },
      options,
    );
  }

  /**
   * List Notifications
   *
   * @remarks
   * Retrieves a paginated list of all notifications in the Amazon Connect instance.
   *
   * @returns Success
   *
   * @throws {@link Notifications.ListNotificationsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listNotifications(
    request: Notifications.ListNotificationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListNotificationsResponse, Notifications.ListNotificationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/notifications/{InstanceId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "InstanceId", value: request.instanceId, schema: s.string() }],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listNotificationsResponseSchema },
        errorFactory: Notifications.ListNotificationsError,
      },
      options,
    );
  }

  /**
   * List User Notifications
   *
   * @remarks
   * Retrieves a paginated list of notifications for a specific user, including the notification
   * status for that user.
   *
   * @returns Success
   *
   * @throws {@link Notifications.ListUserNotificationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listUserNotifications(
    request: Notifications.ListUserNotificationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListUserNotificationsResponse, Notifications.ListUserNotificationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/users/{InstanceId}/{UserId}/notifications"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "UserId", value: request.userId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listUserNotificationsResponseSchema },
        errorFactory: Notifications.ListUserNotificationsError,
      },
      options,
    );
  }

  /**
   * Update Notification Content
   *
   * @remarks
   * Updates the localized content of an existing notification. This operation applies to all users
   * for whom the notification was sent.
   *
   * @returns Success
   *
   * @throws {@link Notifications.UpdateNotificationContentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateNotificationContent(
    request: Notifications.UpdateNotificationContentRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Notifications.UpdateNotificationContentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/notifications/{InstanceId}/{NotificationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "NotificationId", value: request.notificationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => notificationsRequestUpdateNotificationContentSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Notifications.UpdateNotificationContentError,
      },
      options,
    );
  }

  /**
   * Update User Notification Status
   *
   * @remarks
   * Updates the status of a notification for a specific user, such as marking it as read or hidden.
   * Users can only update notification status for notifications that have been sent to them. READ
   * status deprioritizes the notification and greys it out, while HIDDEN status removes it from the
   * notification widget.
   *
   * @returns Success
   *
   * @throws {@link Notifications.UpdateUserNotificationStatusError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonConnectError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateUserNotificationStatus(
    request: Notifications.UpdateUserNotificationStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Notifications.UpdateUserNotificationStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/users/{InstanceId}/{UserId}/notifications/{NotificationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "InstanceId", value: request.instanceId, schema: s.string() },
          { name: "NotificationId", value: request.notificationId, schema: s.string() },
          { name: "UserId", value: request.userId, schema: s.string() },
        ],
        query: [],
        headers: [
          {
            name: "x-amz-last-modified-time",
            value: request.xAmzLastModifiedTime,
            schema: s.optional(s.dateTime()),
          },
          {
            name: "x-amz-last-modified-region",
            value: request.xAmzLastModifiedRegion,
            schema: s.optional(s.string()),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usersNotificationsNotificationIdRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Notifications.UpdateUserNotificationStatusError,
      },
      options,
    );
  }
}

export namespace Notifications {
  export type CreateNotificationRequest = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    body?: NotificationsRequest;
  };

  export class CreateNotificationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"duplicateResourceException", DuplicateResourceException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateNotificationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 409,
        kind: "duplicateResourceException",
        decode: { kind: "json", schema: duplicateResourceExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteNotificationRequest = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The unique identifier for the notification to delete. */
    notificationId: string;
  };

  export class DeleteNotificationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteNotificationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DescribeNotificationRequest = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The unique identifier for the notification. */
    notificationId: string;
  };

  export class DescribeNotificationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeNotificationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListNotificationsRequest = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response to
     * retrieve the next page of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. Valid range is 1-100. */
    maxResults?: number;
  };

  export class ListNotificationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListNotificationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListUserNotificationsRequest = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The identifier of the user. */
    userId: string;
    /**
     * The token for the next set of results. Use the value returned in the previous response to
     * retrieve the next page of results.
     */
    nextToken?: string;
    /** The maximum number of results to return per page. Valid range is 1-1000. */
    maxResults?: number;
  };

  export class ListUserNotificationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListUserNotificationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateNotificationContentRequest = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The unique identifier for the notification to update. */
    notificationId: string;
    body?: NotificationsRequestUpdateNotificationContent;
  };

  export class UpdateNotificationContentError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateNotificationContentError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateUserNotificationStatusRequest = {
    /**
     * The identifier of the Amazon Connect instance. You can find the instance ID in the Amazon
     * Resource Name (ARN) of the instance.
     */
    instanceId: string;
    /** The unique identifier for the notification. */
    notificationId: string;
    /** The identifier of the user whose notification status is being updated. */
    userId: string;
    /**
     * The timestamp when the notification status was last modified. Used for cross-region
     * replication and optimistic locking.
     */
    xAmzLastModifiedTime?: Date;
    /**
     * The AWS Region where the notification status was last modified. Used for cross-region
     * replication.
     */
    xAmzLastModifiedRegion?: string;
    body?: UsersNotificationsNotificationIdRequest;
  };

  export class UpdateUserNotificationStatusError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServiceException", InternalServiceException>
      | Declared<"invalidParameterException", InvalidParameterException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserNotificationStatusError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServiceException",
        decode: { kind: "json", schema: internalServiceExceptionSchema },
      },
      {
        on: 400,
        kind: "invalidParameterException",
        decode: { kind: "json", schema: invalidParameterExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
