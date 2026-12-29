// Auto-generated Zod schemas from OpenAPI spec. DO NOT EDIT.
/* eslint-disable */
import { z } from "zod";

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };
const JsonValue: z.ZodType<JsonValue> = z.lazy(() =>
  z.union([z.string(), z.number(), z.boolean(), z.null(), z.array(JsonValue), z.record(JsonValue)])
);
const ErrorCategory = z.string();
const ErrorEntry = z
  .object({
    code: z.string().min(1),
    field: z.string().nullish(),
    message: z.string().min(1),
  })
  .passthrough();
const ErrorNext = z
  .object({ command: z.string().nullable(), docs: z.string().nullable() })
  .partial()
  .passthrough();
const ErrorResponse = z
  .object({
    status: z.number().int(),
    code: z.string(),
    category: ErrorCategory,
    retryable: z.boolean(),
    message: z.string(),
    timestamp: z.number().int(),
    requestId: z.string().nullish(),
    errors: z.array(ErrorEntry.nullable()).nullish(),
    retryAfterSeconds: z.number().int().nullish(),
    resource: z.string().nullish(),
    used: z.number().int().nullish(),
    limit: z.number().int().nullish(),
    resetsAt: z.string().nullish(),
    plan: z.string().nullish(),
    upgradeUrl: z.string().nullish(),
    requiredPlan: z.string().nullish(),
    canRaise: z.string().nullish(),
    owner: z.string().nullish(),
    required: z.string().nullish(),
    have: z.number().int().nullish(),
    reason: z.string().nullish(),
    next: ErrorNext.nullish(),
    details: z.record(JsonValue.nullable()).nullish(),
    expiredAt: z.string().datetime({ offset: true }).nullish(),
    policy: z.string().nullish(),
  })
  .passthrough();
const DatadogChannelConfig = z
  .object({
    channelType: z.literal("datadog"),
    apiKey: z.string().min(1),
    site: z.string().nullish(),
    tags: z.string().nullish(),
  })
  .strict();
const DiscordChannelConfig = z
  .object({
    channelType: z.literal("discord"),
    webhookUrl: z.string().min(1),
    mentionRoleId: z.string().nullish(),
  })
  .strict();
const EmailChannelConfig = z
  .object({
    channelType: z.literal("email"),
    recipients: z.array(z.string().email()).min(1),
  })
  .strict();
const GitLabChannelConfig = z
  .object({
    channelType: z.literal("gitlab"),
    endpointUrl: z.string().min(1),
    authorizationKey: z.string().min(1),
  })
  .strict();
const GoogleChatChannelConfig = z
  .object({
    channelType: z.literal("google_chat"),
    webhookUrl: z.string().min(1),
  })
  .strict();
const IncidentIoChannelConfig = z
  .object({
    channelType: z.literal("incident_io"),
    apiKey: z.string().min(1),
    severityId: z.string().nullish(),
    visibility: z.string().nullish(),
  })
  .strict();
const JiraChannelConfig = z
  .object({
    channelType: z.literal("jira"),
    domain: z.string().min(1),
    email: z.string().min(1),
    apiToken: z.string().min(1),
    projectKey: z.string().min(1),
    issueType: z.string().nullish(),
  })
  .strict();
const LinearChannelConfig = z
  .object({
    channelType: z.literal("linear"),
    apiKey: z.string().min(1),
    teamId: z.string().min(1),
    labelId: z.string().nullish(),
  })
  .strict();
const MattermostChannelConfig = z
  .object({
    channelType: z.literal("mattermost"),
    webhookUrl: z.string().min(1),
    channel: z.string().nullish(),
    iconUrl: z.string().nullish(),
  })
  .strict();
const OpsGenieChannelConfig = z
  .object({
    channelType: z.literal("opsgenie"),
    apiKey: z.string().min(1),
    region: z.string().nullish(),
  })
  .strict();
const PagerDutyChannelConfig = z
  .object({
    channelType: z.literal("pagerduty"),
    routingKey: z.string().min(1),
    severityOverride: z.string().nullish(),
  })
  .strict();
const PhoneCallChannelConfig = z
  .object({
    channelType: z.literal("phone_call"),
    phoneNumber: z.string().nullish(),
    verifiedPhoneNumberId: z.number().int().nullish(),
    phoneNumbers: z.array(z.string().nullable()).nullish(),
    voiceLanguage: z.string().nullish(),
    preferredLanguage: z.string().nullish(),
  })
  .strict();
const PushbulletChannelConfig = z
  .object({
    channelType: z.literal("pushbullet"),
    accessToken: z.string().min(1),
    deviceIden: z.string().nullish(),
  })
  .strict();
const PushoverChannelConfig = z
  .object({
    channelType: z.literal("pushover"),
    userKey: z.string().min(1),
    appToken: z.string().min(1),
    priority: z.string().nullish(),
    sound: z.string().nullish(),
  })
  .strict();
const RootlyChannelConfig = z
  .object({
    channelType: z.literal("rootly"),
    apiKey: z.string().min(1),
    severity: z.string().nullish(),
  })
  .strict();
const SlackChannelConfig = z
  .object({
    channelType: z.literal("slack"),
    webhookUrl: z.string().min(1),
    mentionText: z.string().nullish(),
  })
  .strict();
const SmsChannelConfig = z
  .object({
    channelType: z.literal("sms"),
    phoneNumber: z.string().nullish(),
    verifiedPhoneNumberId: z.number().int().nullish(),
    phoneNumbers: z.array(z.string().nullable()).nullish(),
    preferredLanguage: z.string().nullish(),
  })
  .strict();
const SplunkOnCallChannelConfig = z
  .object({
    channelType: z.literal("splunk_oncall"),
    apiKey: z.string().min(1),
    routingKey: z.string().min(1),
  })
  .strict();
const TeamsChannelConfig = z
  .object({ channelType: z.literal("teams"), webhookUrl: z.string().min(1) })
  .strict();
const TelegramChannelConfig = z
  .object({
    channelType: z.literal("telegram"),
    botToken: z.string().min(1),
    chatId: z.string().min(1),
  })
  .strict();
const WebhookChannelConfig = z
  .object({
    channelType: z.literal("webhook"),
    url: z.string().min(1),
    signingSecret: z.string().nullish(),
    customHeaders: z.record(z.string().nullable()).nullish(),
  })
  .strict();
const ZapierChannelConfig = z
  .object({ channelType: z.literal("zapier"), webhookUrl: z.string().min(1) })
  .strict();
const CreateAlertChannelRequest = z
  .object({
    name: z.string().min(0).max(255),
    config: z.union([
      DatadogChannelConfig,
      DiscordChannelConfig,
      EmailChannelConfig,
      GitLabChannelConfig,
      GoogleChatChannelConfig,
      IncidentIoChannelConfig,
      JiraChannelConfig,
      LinearChannelConfig,
      MattermostChannelConfig,
      OpsGenieChannelConfig,
      PagerDutyChannelConfig,
      PhoneCallChannelConfig,
      PushbulletChannelConfig,
      PushoverChannelConfig,
      RootlyChannelConfig,
      SlackChannelConfig,
      SmsChannelConfig,
      SplunkOnCallChannelConfig,
      TeamsChannelConfig,
      TelegramChannelConfig,
      WebhookChannelConfig,
      ZapierChannelConfig,
    ]),
    managedBy: z
      .enum(["DASHBOARD", "CLI", "TERRAFORM", "MCP", "API", "GIT"])
      .nullish(),
    enabled: z.boolean().nullish(),
  })
  .strict();
const UpdateDatadogChannelConfig = z
  .object({
    channelType: z.literal("datadog"),
    apiKey: z.string().nullish(),
    site: z.string().nullish(),
    tags: z.string().nullish(),
  })
  .strict();
const UpdateDiscordChannelConfig = z
  .object({
    channelType: z.literal("discord"),
    webhookUrl: z.string().nullish(),
    mentionRoleId: z.string().nullish(),
  })
  .strict();
const UpdateEmailChannelConfig = z
  .object({
    channelType: z.literal("email"),
    recipients: z.array(z.string().email()).min(1),
  })
  .strict();
const UpdateGitLabChannelConfig = z
  .object({
    channelType: z.literal("gitlab"),
    endpointUrl: z.string().min(1),
    authorizationKey: z.string().nullish(),
  })
  .strict();
const UpdateGoogleChatChannelConfig = z
  .object({
    channelType: z.literal("google_chat"),
    webhookUrl: z.string().nullish(),
  })
  .strict();
const UpdateIncidentIoChannelConfig = z
  .object({
    channelType: z.literal("incident_io"),
    apiKey: z.string().nullish(),
    severityId: z.string().nullish(),
    visibility: z.string().nullish(),
  })
  .strict();
const UpdateJiraChannelConfig = z
  .object({
    channelType: z.literal("jira"),
    domain: z.string().min(1),
    email: z.string().min(1),
    apiToken: z.string().nullish(),
    projectKey: z.string().min(1),
    issueType: z.string().nullish(),
  })
  .strict();
const UpdateLinearChannelConfig = z
  .object({
    channelType: z.literal("linear"),
    apiKey: z.string().nullish(),
    teamId: z.string().min(1),
    labelId: z.string().nullish(),
  })
  .strict();
const UpdateMattermostChannelConfig = z
  .object({
    channelType: z.literal("mattermost"),
    webhookUrl: z.string().nullish(),
    channel: z.string().nullish(),
    iconUrl: z.string().nullish(),
  })
  .strict();
const UpdateOpsGenieChannelConfig = z
  .object({
    channelType: z.literal("opsgenie"),
    apiKey: z.string().nullish(),
    region: z.string().nullish(),
  })
  .strict();
const UpdatePagerDutyChannelConfig = z
  .object({
    channelType: z.literal("pagerduty"),
    routingKey: z.string().nullish(),
    severityOverride: z.string().nullish(),
  })
  .strict();
const UpdatePhoneCallChannelConfig = z
  .object({
    channelType: z.literal("phone_call"),
    phoneNumber: z.string().nullish(),
    verifiedPhoneNumberId: z.number().int().nullish(),
    phoneNumbers: z.array(z.string().nullable()).nullish(),
    voiceLanguage: z.string().nullish(),
    preferredLanguage: z.string().nullish(),
  })
  .strict();
const UpdatePushbulletChannelConfig = z
  .object({
    channelType: z.literal("pushbullet"),
    accessToken: z.string().nullish(),
    deviceIden: z.string().nullish(),
  })
  .strict();
const UpdatePushoverChannelConfig = z
  .object({
    channelType: z.literal("pushover"),
    userKey: z.string().nullish(),
    appToken: z.string().nullish(),
    priority: z.string().nullish(),
    sound: z.string().nullish(),
  })
  .strict();
const UpdateRootlyChannelConfig = z
  .object({
    channelType: z.literal("rootly"),
    apiKey: z.string().nullish(),
    severity: z.string().nullish(),
  })
  .strict();
const UpdateSlackChannelConfig = z
  .object({
    channelType: z.literal("slack"),
    webhookUrl: z.string().nullish(),
    mentionText: z.string().nullish(),
  })
  .strict();
const UpdateSmsChannelConfig = z
  .object({
    channelType: z.literal("sms"),
    phoneNumber: z.string().nullish(),
    verifiedPhoneNumberId: z.number().int().nullish(),
    phoneNumbers: z.array(z.string().nullable()).nullish(),
    preferredLanguage: z.string().nullish(),
  })
  .strict();
const UpdateSplunkOnCallChannelConfig = z
  .object({
    channelType: z.literal("splunk_oncall"),
    apiKey: z.string().nullish(),
    routingKey: z.string().min(1),
  })
  .strict();
const UpdateTeamsChannelConfig = z
  .object({ channelType: z.literal("teams"), webhookUrl: z.string().nullish() })
  .strict();
const UpdateTelegramChannelConfig = z
  .object({
    channelType: z.literal("telegram"),
    botToken: z.string().nullish(),
    chatId: z.string().min(1),
  })
  .strict();
const UpdateWebhookChannelConfig = z
  .object({
    channelType: z.literal("webhook"),
    url: z.string().nullish(),
    signingSecret: z.string().nullish(),
    customHeaders: z.record(z.string().nullable()).nullish(),
  })
  .strict();
const UpdateZapierChannelConfig = z
  .object({
    channelType: z.literal("zapier"),
    webhookUrl: z.string().nullish(),
  })
  .strict();
const UpdateAlertChannelRequest = z
  .object({
    name: z.string().min(0).max(255),
    config: z.union([
      UpdateDatadogChannelConfig,
      UpdateDiscordChannelConfig,
      UpdateEmailChannelConfig,
      UpdateGitLabChannelConfig,
      UpdateGoogleChatChannelConfig,
      UpdateIncidentIoChannelConfig,
      UpdateJiraChannelConfig,
      UpdateLinearChannelConfig,
      UpdateMattermostChannelConfig,
      UpdateOpsGenieChannelConfig,
      UpdatePagerDutyChannelConfig,
      UpdatePhoneCallChannelConfig,
      UpdatePushbulletChannelConfig,
      UpdatePushoverChannelConfig,
      UpdateRootlyChannelConfig,
      UpdateSlackChannelConfig,
      UpdateSmsChannelConfig,
      UpdateSplunkOnCallChannelConfig,
      UpdateTeamsChannelConfig,
      UpdateTelegramChannelConfig,
      UpdateWebhookChannelConfig,
      UpdateZapierChannelConfig,
    ]),
    managedBy: z
      .enum(["DASHBOARD", "CLI", "TERRAFORM", "MCP", "API", "GIT"])
      .nullish(),
    enabled: z.boolean().nullish(),
  })
  .strict();
const SetEnabledRequest = z.object({ enabled: z.boolean() }).strict();
const TestAlertChannelRequest = z
  .object({
    config: z.union([
      DatadogChannelConfig,
      DiscordChannelConfig,
      EmailChannelConfig,
      GitLabChannelConfig,
      GoogleChatChannelConfig,
      IncidentIoChannelConfig,
      JiraChannelConfig,
      LinearChannelConfig,
      MattermostChannelConfig,
      OpsGenieChannelConfig,
      PagerDutyChannelConfig,
      PhoneCallChannelConfig,
      PushbulletChannelConfig,
      PushoverChannelConfig,
      RootlyChannelConfig,
      SlackChannelConfig,
      SmsChannelConfig,
      SplunkOnCallChannelConfig,
      TeamsChannelConfig,
      TelegramChannelConfig,
      WebhookChannelConfig,
      ZapierChannelConfig,
    ]),
  })
  .strict();
const CreateApiKeyRequest = z
  .object({
    name: z.string().min(0).max(200),
    expiresAt: z.string().datetime({ offset: true }).nullish(),
    preset: z.string().nullish(),
    scopes: z.array(z.string()).nullish(),
    tool: z
      .enum(["DASHBOARD", "CLI", "TERRAFORM", "MCP", "API", "GIT"])
      .nullish(),
  })
  .strict();
const UpdateApiKeyRequest = z
  .object({ name: z.string().min(0).max(200) })
  .strict();
const CreateDeviceAuthorizationRequest = z
  .object({ clientName: z.string().min(0).max(190) })
  .strict();
const DeviceTokenRequest = z
  .object({ deviceCode: z.string().min(0).max(128) })
  .strict();
const CreateBundleRequest = z
  .object({
    files: z.record(z.string()),
    entrypoint: z.string().min(0).max(512).nullish(),
    runtimeId: z.string().min(0).max(32).nullish(),
    include: z.array(z.string().min(0).max(512)).max(256).nullish(),
  })
  .strict();
const CreateDemoBookingRequest = z
  .object({
    leadId: z.string().uuid(),
    attemptId: z.string().uuid(),
    fullName: z.string().min(0).max(150),
    email: z.string().min(0).max(254).email(),
    companyUrl: z
      .string()
      .min(0)
      .max(2048)
      .regex(/^$|https?:\/\/[^\s]+/),
    product: z.string().min(0).max(100),
    message: z.string().min(0).max(3000),
    startTime: z.string().datetime({ offset: true }),
    timezone: z.string().min(0).max(100),
    slotToken: z.string().min(0).max(512),
    attribution: z.record(z.string()),
  })
  .strict();
const AcquireDeployLockRequest = z
  .object({
    lockedBy: z.string().min(1),
    ttlMinutes: z.number().int().nullish(),
  })
  .strict();
const WaitEmailMessageRequest = z
  .object({
    timeoutMs: z.number().int().nullable(),
    receivedAfter: z.string().datetime({ offset: true }).nullable(),
    to: z.string().nullable(),
    subjectContains: z.string().nullable(),
    domain: z.string().nullable(),
  })
  .partial()
  .strict();
const CreateEmailDomainRequest = z
  .object({
    kind: z.enum(["assigned", "custom"]).nullable(),
    name: z.string().nullable(),
  })
  .partial()
  .strict();
const UpdateEmailDomainRequest = z
  .object({
    status: z
      .enum(["active", "disabled", "pending_dns", "verification_failed"])
      .nullable(),
  })
  .partial()
  .strict();
const InjectEmailMessageRequest = z
  .object({
    to: z.string().min(1),
    from: z.string().min(1),
    subject: z.string().nullish(),
    text: z.string().nullish(),
    html: z.string().nullish(),
    headers: z.record(z.array(z.string().nullable()).nullable()).nullish(),
  })
  .strict();
const CreateEnvironmentRequest = z
  .object({
    name: z.string().min(0).max(100),
    slug: z
      .string()
      .min(0)
      .max(100)
      .regex(/^[a-z0-9][a-z0-9_-]*$/),
    variables: z.record(z.string().nullable()).nullish(),
    isDefault: z.boolean().nullish(),
  })
  .strict();
const UpdateEnvironmentRequest = z
  .object({
    name: z.string().min(0).max(100).nullable(),
    variables: z.record(z.string().nullable()).nullable(),
    isDefault: z.boolean().nullable(),
  })
  .partial()
  .strict();
const CreateManualIncidentRequest = z
  .object({
    title: z.string().min(1),
    severity: z.enum(["DOWN", "DEGRADED", "MAINTENANCE"]),
    monitorId: z.string().uuid().nullish(),
    body: z.string().nullish(),
    serviceId: z.string().uuid().nullish(),
    serviceIncidentId: z.string().uuid().nullish(),
  })
  .strict();
const UpdateIncidentRequest = z
  .object({
    title: z.string().min(1).max(2147483647).nullable(),
    severity: z.enum(["DOWN", "DEGRADED", "MAINTENANCE"]).nullable(),
  })
  .partial()
  .strict();
const ResolveIncidentRequest = z
  .object({ body: z.string().nullable() })
  .partial()
  .strict();
const AddIncidentUpdateRequest = z
  .object({
    body: z.string().nullish(),
    newStatus: z
      .enum(["WATCHING", "TRIGGERED", "CONFIRMED", "RESOLVED"])
      .nullish(),
    notifySubscribers: z.boolean(),
  })
  .strict();
const CreateInviteRequest = z
  .object({
    email: z.string().min(1).email(),
    roleOffered: z.enum([
      "OWNER",
      "ADMIN",
      "MEMBER",
      "INCIDENT_AUTHOR",
      "VIEWER",
    ]),
  })
  .strict();
const CreateMaintenanceWindowRequest = z
  .object({
    monitorId: z.string().uuid().nullish(),
    startsAt: z.string().datetime({ offset: true }),
    endsAt: z.string().datetime({ offset: true }),
    repeatRule: z.string().min(0).max(100).nullish(),
    reason: z.string().min(0).max(500).nullish(),
    suppressAlerts: z.boolean().nullish(),
  })
  .strict();
const UpdateMaintenanceWindowRequest = z
  .object({
    monitorId: z.string().uuid().nullish(),
    startsAt: z.string().datetime({ offset: true }),
    endsAt: z.string().datetime({ offset: true }),
    repeatRule: z.string().min(0).max(100).nullish(),
    reason: z.string().min(0).max(500).nullish(),
    suppressAlerts: z.boolean().nullish(),
  })
  .strict();
const ChangeRoleRequest = z
  .object({
    orgRole: z.enum(["OWNER", "ADMIN", "MEMBER", "INCIDENT_AUTHOR", "VIEWER"]),
  })
  .strict();
const ChangeStatusRequest = z
  .object({
    status: z.enum([
      "INVITED",
      "ACTIVE",
      "SUSPENDED",
      "LEFT",
      "REMOVED",
      "DECLINED",
    ]),
  })
  .strict();
const DnsMonitorConfig = z
  .object({
    hostname: z.string().min(1),
    recordTypes: z
      .array(
        z
          .enum([
            "A",
            "AAAA",
            "CNAME",
            "MX",
            "NS",
            "TXT",
            "SRV",
            "SOA",
            "CAA",
            "PTR",
          ])
          .nullable()
      )
      .nullish(),
    nameservers: z.array(z.string().nullable()).nullish(),
    timeoutMs: z.number().int().nullish(),
    totalTimeoutMs: z.number().int().nullish(),
  })
  .strict();
const HeartbeatMonitorConfig = z
  .object({
    expectedInterval: z.number().int().gte(1).lte(86400),
    gracePeriod: z.number().int().gte(1),
  })
  .strict();
const HttpMonitorConfig = z
  .object({
    url: z.string().min(1),
    method: z.enum(["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD"]),
    customHeaders: z.record(z.string().nullable()).nullish(),
    requestBody: z.string().nullish(),
    contentType: z.string().nullish(),
    verifyTls: z.boolean().nullish(),
  })
  .strict();
const IcmpMonitorConfig = z
  .object({
    host: z.string().min(1),
    packetCount: z.number().int().gte(1).lte(20).nullish(),
    timeoutMs: z.number().int().nullish(),
  })
  .strict();
const McpServerMonitorConfig = z
  .object({
    command: z.string().min(1),
    args: z.array(z.string().nullable()).nullish(),
    env: z.record(z.string().nullable()).nullish(),
  })
  .strict();
const ScriptMonitorConfig = z
  .object({
    timeoutSeconds: z.number().int().gte(5).lte(240).nullable(),
    runtimeId: z
      .string()
      .min(0)
      .max(32)
      .regex(/^$|^[A-Za-z0-9._-]+$/)
      .nullable(),
  })
  .partial()
  .strict();
const TcpMonitorConfig = z
  .object({
    host: z.string().min(1),
    port: z.number().int().gte(1).lte(65535),
    timeoutMs: z.number().int().nullish(),
  })
  .strict();
const BodyContainsAssertion = z
  .object({ type: z.literal("body_contains"), substring: z.string().min(1) })
  .strict();
const DnsExpectedCnameAssertion = z
  .object({ type: z.literal("dns_expected_cname"), value: z.string().min(1) })
  .strict();
const DnsExpectedIpsAssertion = z
  .object({
    type: z.literal("dns_expected_ips"),
    ips: z.array(z.string()).min(1),
  })
  .strict();
const DnsMaxAnswersAssertion = z
  .object({
    type: z.literal("dns_max_answers"),
    recordType: z.string().min(1),
    max: z.number().int(),
  })
  .strict();
const DnsMinAnswersAssertion = z
  .object({
    type: z.literal("dns_min_answers"),
    recordType: z.string().min(1),
    min: z.number().int(),
  })
  .strict();
const DnsRecordContainsAssertion = z
  .object({
    type: z.literal("dns_record_contains"),
    recordType: z.string().min(1),
    substring: z.string().min(1),
  })
  .strict();
const DnsRecordEqualsAssertion = z
  .object({
    type: z.literal("dns_record_equals"),
    recordType: z.string().min(1),
    value: z.string().min(1),
  })
  .strict();
const DnsResolvesAssertion = z
  .object({ type: z.literal("dns_resolves") })
  .strict();
const DnsResponseTimeAssertion = z
  .object({ type: z.literal("dns_response_time"), maxMs: z.number().int() })
  .strict();
const DnsResponseTimeWarnAssertion = z
  .object({
    type: z.literal("dns_response_time_warn"),
    warnMs: z.number().int(),
  })
  .strict();
const DnsTtlHighAssertion = z
  .object({ type: z.literal("dns_ttl_high"), maxTtl: z.number().int() })
  .strict();
const DnsTtlLowAssertion = z
  .object({ type: z.literal("dns_ttl_low"), minTtl: z.number().int() })
  .strict();
const DnsTxtContainsAssertion = z
  .object({ type: z.literal("dns_txt_contains"), substring: z.string().min(1) })
  .strict();
const HeaderValueAssertion = z
  .object({
    type: z.literal("header_value"),
    headerName: z.string().min(1),
    expected: z.string().min(1),
    operator: z.enum([
      "equals",
      "contains",
      "less_than",
      "greater_than",
      "matches",
      "range",
    ]),
  })
  .strict();
const HeartbeatIntervalDriftAssertion = z
  .object({
    type: z.literal("heartbeat_interval_drift"),
    maxDeviationPercent: z.number().int().gte(1).lte(100),
  })
  .strict();
const HeartbeatMaxIntervalAssertion = z
  .object({
    type: z.literal("heartbeat_max_interval"),
    maxSeconds: z.number().int().gte(1),
  })
  .strict();
const HeartbeatPayloadContainsAssertion = z
  .object({
    type: z.literal("heartbeat_payload_contains"),
    path: z.string().min(1),
    value: z.string(),
  })
  .strict();
const HeartbeatReceivedAssertion = z
  .object({ type: z.literal("heartbeat_received") })
  .strict();
const IcmpPacketLossAssertion = z
  .object({
    type: z.literal("icmp_packet_loss"),
    maxPercent: z.number().gte(0).lte(100),
  })
  .strict();
const IcmpReachableAssertion = z
  .object({ type: z.literal("icmp_reachable") })
  .strict();
const IcmpResponseTimeAssertion = z
  .object({ type: z.literal("icmp_response_time"), maxMs: z.number().int() })
  .strict();
const IcmpResponseTimeWarnAssertion = z
  .object({
    type: z.literal("icmp_response_time_warn"),
    warnMs: z.number().int(),
  })
  .strict();
const JsonPathAssertion = z
  .object({
    type: z.literal("json_path"),
    path: z.string().min(1),
    expected: z.string().min(1),
    operator: z.enum([
      "equals",
      "contains",
      "less_than",
      "greater_than",
      "matches",
      "range",
    ]),
  })
  .strict();
const McpConnectsAssertion = z
  .object({ type: z.literal("mcp_connects") })
  .strict();
const McpHasCapabilityAssertion = z
  .object({
    type: z.literal("mcp_has_capability"),
    capability: z.string().min(1),
  })
  .strict();
const McpMinToolsAssertion = z
  .object({ type: z.literal("mcp_min_tools"), min: z.number().int() })
  .strict();
const McpProtocolVersionAssertion = z
  .object({
    type: z.literal("mcp_protocol_version"),
    version: z.string().min(1),
  })
  .strict();
const McpResponseTimeAssertion = z
  .object({ type: z.literal("mcp_response_time"), maxMs: z.number().int() })
  .strict();
const McpResponseTimeWarnAssertion = z
  .object({
    type: z.literal("mcp_response_time_warn"),
    warnMs: z.number().int(),
  })
  .strict();
const McpToolAvailableAssertion = z
  .object({
    type: z.literal("mcp_tool_available"),
    toolName: z.string().min(1),
  })
  .strict();
const McpToolCountChangedAssertion = z
  .object({
    type: z.literal("mcp_tool_count_changed"),
    expectedCount: z.number().int(),
  })
  .strict();
const RedirectCountAssertion = z
  .object({ type: z.literal("redirect_count"), maxCount: z.number().int() })
  .strict();
const RedirectTargetAssertion = z
  .object({
    type: z.literal("redirect_target"),
    expected: z.string().min(1),
    operator: z.enum([
      "equals",
      "contains",
      "less_than",
      "greater_than",
      "matches",
      "range",
    ]),
  })
  .strict();
const RegexBodyAssertion = z
  .object({ type: z.literal("regex_body"), pattern: z.string().min(1) })
  .strict();
const ResponseSizeAssertion = z
  .object({ type: z.literal("response_size"), maxBytes: z.number().int() })
  .strict();
const ResponseTimeAssertion = z
  .object({ type: z.literal("response_time"), thresholdMs: z.number().int() })
  .strict();
const ResponseTimeWarnAssertion = z
  .object({ type: z.literal("response_time_warn"), warnMs: z.number().int() })
  .strict();
const SslExpiryAssertion = z
  .object({ type: z.literal("ssl_expiry"), minDaysRemaining: z.number().int() })
  .strict();
const StatusCodeAssertion = z
  .object({
    type: z.literal("status_code"),
    expected: z.string().min(1),
    operator: z.enum([
      "equals",
      "contains",
      "less_than",
      "greater_than",
      "matches",
      "range",
    ]),
  })
  .strict();
const TcpConnectsAssertion = z
  .object({ type: z.literal("tcp_connects") })
  .strict();
const TcpResponseTimeAssertion = z
  .object({ type: z.literal("tcp_response_time"), maxMs: z.number().int() })
  .strict();
const TcpResponseTimeWarnAssertion = z
  .object({
    type: z.literal("tcp_response_time_warn"),
    warnMs: z.number().int(),
  })
  .strict();
const CreateAssertionRequest = z
  .object({
    config: z.union([
      BodyContainsAssertion,
      DnsExpectedCnameAssertion,
      DnsExpectedIpsAssertion,
      DnsMaxAnswersAssertion,
      DnsMinAnswersAssertion,
      DnsRecordContainsAssertion,
      DnsRecordEqualsAssertion,
      DnsResolvesAssertion,
      DnsResponseTimeAssertion,
      DnsResponseTimeWarnAssertion,
      DnsTtlHighAssertion,
      DnsTtlLowAssertion,
      DnsTxtContainsAssertion,
      HeaderValueAssertion,
      HeartbeatIntervalDriftAssertion,
      HeartbeatMaxIntervalAssertion,
      HeartbeatPayloadContainsAssertion,
      HeartbeatReceivedAssertion,
      IcmpPacketLossAssertion,
      IcmpReachableAssertion,
      IcmpResponseTimeAssertion,
      IcmpResponseTimeWarnAssertion,
      JsonPathAssertion,
      McpConnectsAssertion,
      McpHasCapabilityAssertion,
      McpMinToolsAssertion,
      McpProtocolVersionAssertion,
      McpResponseTimeAssertion,
      McpResponseTimeWarnAssertion,
      McpToolAvailableAssertion,
      McpToolCountChangedAssertion,
      RedirectCountAssertion,
      RedirectTargetAssertion,
      RegexBodyAssertion,
      ResponseSizeAssertion,
      ResponseTimeAssertion,
      ResponseTimeWarnAssertion,
      SslExpiryAssertion,
      StatusCodeAssertion,
      TcpConnectsAssertion,
      TcpResponseTimeAssertion,
      TcpResponseTimeWarnAssertion,
    ]),
    severity: z.enum(["fail", "warn"]).nullish(),
  })
  .strict();
const BearerAuthConfig = z
  .object({
    type: z.literal("bearer"),
    vaultSecretId: z.string().uuid().nullish(),
  })
  .strict();
const BasicAuthConfig = z
  .object({
    type: z.literal("basic"),
    vaultSecretId: z.string().uuid().nullish(),
  })
  .strict();
const HeaderAuthConfig = z
  .object({
    type: z.literal("header"),
    headerName: z
      .string()
      .min(1)
      .regex(/^[A-Za-z0-9\-_]+$/),
    vaultSecretId: z.string().uuid().nullish(),
  })
  .strict();
const ApiKeyAuthConfig = z
  .object({
    type: z.literal("api_key"),
    headerName: z
      .string()
      .min(1)
      .regex(/^[A-Za-z0-9\-_]+$/),
    vaultSecretId: z.string().uuid().nullish(),
  })
  .strict();
const MonitorAuthConfig = z.discriminatedUnion("type", [
  BearerAuthConfig,
  BasicAuthConfig,
  HeaderAuthConfig,
  ApiKeyAuthConfig,
]);
const TriggerRule = z
  .object({
    type: z.enum([
      "consecutive_failures",
      "failures_in_window",
      "response_time",
    ]),
    count: z.number().int().nullish(),
    windowMinutes: z.number().int().nullish(),
    scope: z.enum(["per_region", "any_region"]).nullable(),
    thresholdMs: z.number().int().nullish(),
    severity: z.enum(["down", "degraded"]),
    aggregationType: z.enum(["all_exceed", "average", "p95", "max"]).nullish(),
  })
  .strict();
const ConfirmationPolicy = z
  .object({
    type: z.literal("multi_region"),
    minRegionsFailing: z.number().int(),
    maxWaitSeconds: z.number().int(),
  })
  .strict();
const RecoveryPolicy = z
  .object({
    consecutiveSuccesses: z.number().int(),
    minRegionsPassing: z.number().int(),
    cooldownMinutes: z.number().int(),
  })
  .strict();
const UpdateIncidentPolicyRequest = z
  .object({
    triggerRules: z.array(TriggerRule).min(1),
    confirmation: ConfirmationPolicy,
    recovery: RecoveryPolicy,
  })
  .strict();
const NewTagRequest = z
  .object({
    name: z.string().min(0).max(100),
    color: z
      .string()
      .regex(/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/)
      .nullish(),
  })
  .strict();
const AddMonitorTagsRequest = z
  .object({
    tagIds: z.array(z.string().uuid()).nullable(),
    newTags: z.array(NewTagRequest).nullable(),
  })
  .partial()
  .strict();
const CapturePolicy = z
  .object({
    screenshots: z.enum(["always", "on_failure", "off"]).nullable(),
    trace: z.enum(["always", "on_failure", "off"]).nullable(),
    video: z.enum(["always", "on_failure", "off"]).nullable(),
    network: z.enum(["always", "on_failure", "off"]).nullable(),
  })
  .partial()
  .strict();
const CodeSource = z
  .object({
    repo: z.string().min(0).max(512).nullable(),
    branch: z.string().min(0).max(255).nullable(),
    commit: z.string().min(0).max(64).nullable(),
    file: z.string().min(0).max(512).nullable(),
  })
  .partial()
  .strict();
const MonitorCodeSpec = z
  .object({
    bundle: z
      .string()
      .min(0)
      .max(80)
      .regex(/^sha256:[a-f0-9]{64}$/),
    entrypoint: z.string().min(0).max(512),
    source: CodeSource.nullish(),
  })
  .strict();
const OwnerDeclaration = z
  .object({
    address: z.string().min(0).max(512).nullable(),
    label: z.string().min(0).max(255).nullable(),
  })
  .partial()
  .strict();
const CreateMonitorRequest = z
  .object({
    name: z.string().min(0).max(255),
    type: z.enum([
      "HTTP",
      "DNS",
      "MCP_SERVER",
      "TCP",
      "ICMP",
      "HEARTBEAT",
      "BROWSER",
      "MULTI_STEP_API",
    ]),
    config: z
      .union([
        DnsMonitorConfig,
        HeartbeatMonitorConfig,
        HttpMonitorConfig,
        IcmpMonitorConfig,
        McpServerMonitorConfig,
        ScriptMonitorConfig,
        TcpMonitorConfig,
      ])
      .nullish(),
    frequencySeconds: z.number().int().gte(10).lte(86400).nullish(),
    enabled: z.boolean().nullish(),
    regions: z.array(z.string()).nullish(),
    managedBy: z
      .enum(["DASHBOARD", "CLI", "TERRAFORM", "MCP", "API", "GIT"])
      .nullish(),
    ownerEnforced: z.boolean().nullish(),
    ownerProject: z.string().min(0).max(255).nullish(),
    environmentId: z.string().uuid().nullish(),
    assertions: z.array(CreateAssertionRequest).nullish(),
    auth: MonitorAuthConfig.nullish(),
    incidentPolicy: UpdateIncidentPolicyRequest.nullish(),
    alertChannelIds: z.array(z.string().uuid()).nullish(),
    tags: AddMonitorTagsRequest.nullish(),
    capturePolicy: CapturePolicy.nullish(),
    fastRetryMaxAttempts: z.number().int().gte(0).lte(10).nullish(),
    runParallel: z.boolean().nullish(),
    definitionId: z.string().uuid().nullish(),
    code: MonitorCodeSpec.nullish(),
    ownerDeclaration: OwnerDeclaration.nullish(),
    secretKeys: z.array(z.string().min(0).max(255)).max(256).nullish(),
  })
  .strict();
const UpdateMonitorRequest = z
  .object({
    name: z.string().min(0).max(255).nullable(),
    config: z
      .union([
        DnsMonitorConfig,
        HeartbeatMonitorConfig,
        HttpMonitorConfig,
        IcmpMonitorConfig,
        McpServerMonitorConfig,
        ScriptMonitorConfig,
        TcpMonitorConfig,
      ])
      .nullable(),
    frequencySeconds: z.number().int().gte(10).lte(86400).nullable(),
    enabled: z.boolean().nullable(),
    regions: z.array(z.string()).nullable(),
    managedBy: z
      .enum(["DASHBOARD", "CLI", "TERRAFORM", "MCP", "API", "GIT"])
      .nullable(),
    ownerEnforced: z.boolean().nullable(),
    ownerProject: z.string().min(0).max(255).nullable(),
    environmentId: z.string().uuid().nullable(),
    clearEnvironmentId: z.boolean().nullable(),
    assertions: z.array(CreateAssertionRequest).nullable(),
    auth: MonitorAuthConfig.nullable(),
    clearAuth: z.boolean().nullable(),
    incidentPolicy: UpdateIncidentPolicyRequest.nullable(),
    alertChannelIds: z.array(z.string().uuid()).nullable(),
    tags: AddMonitorTagsRequest.nullable(),
    capturePolicy: CapturePolicy.nullable(),
    fastRetryMaxAttempts: z.number().int().gte(0).lte(10).nullable(),
    runParallel: z.boolean().nullable(),
    code: MonitorCodeSpec.nullable(),
    acknowledgeRollback: z.string().nullable(),
    status: z.string().nullable(),
    expectedUpdatedAt: z.string().datetime({ offset: true }).nullable(),
    secretKeys: z.array(z.string().min(0).max(255)).max(256).nullable(),
  })
  .partial()
  .strict();
const MonitorOverlayRequest = z
  .object({
    reason: z.string().min(0).max(280).nullable(),
    expiresAt: z.string().datetime({ offset: true }).nullable(),
  })
  .partial()
  .strict();
const PublishRevisionRequest = z
  .object({
    revisionId: z.string().uuid(),
    expectedLiveRevisionId: z.string().uuid().nullish(),
    requireTested: z.boolean().nullish(),
    force: z.boolean().nullish(),
    acknowledgeRollback: z.string().nullish(),
    note: z.string().min(0).max(280).nullish(),
  })
  .strict();
const QuarantineMonitorRequest = z
  .object({
    reason: z.string().min(0).max(280),
    expiresAt: z.string().datetime({ offset: true }),
    fromRunId: z.string().uuid().nullish(),
  })
  .strict();
const RestoreMonitorRequest = z
  .object({ environmentId: z.string().uuid().nullable() })
  .partial()
  .strict();
const CreateDraftRevisionRequest = z.object({ code: MonitorCodeSpec }).strict();
const RunSessionContext = z
  .object({
    id: z.string().min(0).max(255),
    label: z.string().min(0).max(255).nullish(),
    commit: z.string().min(0).max(64).nullish(),
    branch: z.string().min(0).max(255).nullish(),
    url: z
      .string()
      .min(0)
      .max(2048)
      .regex(/^[hH][tT][tT][pP][sS]?:\/\/\S+$/)
      .nullish(),
  })
  .strict();
const CodeTestTargetRequest = z
  .object({
    environmentId: z.string().uuid().nullable(),
    region: z.string().nullable(),
    code: MonitorCodeSpec.nullable(),
    session: RunSessionContext.nullable(),
  })
  .partial()
  .strict();
const RollbackRevisionRequest = z
  .object({
    revisionId: z.string().uuid().nullish(),
    reason: z.string().min(0).max(280),
    emergency: z.boolean().nullish(),
    expectedLiveRevisionId: z.string().uuid().nullish(),
  })
  .strict();
const RemapSecretRequest = z
  .object({ secretId: z.string().uuid().nullable() })
  .partial()
  .strict();
const UpsertMonitorSessionRequest = z
  .object({
    reusePolicy: z.enum(["reuse", "every_run", "on_failure"]),
    setupFile: z.string().min(1),
    expiresAt: z.string().datetime({ offset: true }).nullish(),
  })
  .strict();
const RemoveMonitorTagsRequest = z
  .object({ tagIds: z.array(z.string().uuid()).min(1) })
  .strict();
const TakeoverMonitorRequest = z.object({ field: z.string().min(1) }).strict();
const TestMonitorNotificationsRequest = z
  .object({
    channelIds: z.array(z.string().uuid()).nullish(),
    includeResolved: z.boolean(),
  })
  .strict();
const TransferMonitorRequest = z
  .object({
    to: z.enum(["DASHBOARD", "CLI", "TERRAFORM", "MCP", "API", "GIT"]),
    reason: z.string().min(0).max(280),
    project: z.string().min(0).max(255).nullish(),
    ownerDeclaration: OwnerDeclaration.nullish(),
  })
  .strict();
const TriggerRunRequest = z
  .object({
    regions: z.array(z.string()).nullable(),
    signal: z.boolean().nullable(),
    session: RunSessionContext.nullable(),
  })
  .partial()
  .strict();
const SetAlertChannelsRequest = z
  .object({ channelIds: z.array(z.string().uuid()) })
  .strict();
const UpdateAssertionRequest = z
  .object({
    config: z.union([
      BodyContainsAssertion,
      DnsExpectedCnameAssertion,
      DnsExpectedIpsAssertion,
      DnsMaxAnswersAssertion,
      DnsMinAnswersAssertion,
      DnsRecordContainsAssertion,
      DnsRecordEqualsAssertion,
      DnsResolvesAssertion,
      DnsResponseTimeAssertion,
      DnsResponseTimeWarnAssertion,
      DnsTtlHighAssertion,
      DnsTtlLowAssertion,
      DnsTxtContainsAssertion,
      HeaderValueAssertion,
      HeartbeatIntervalDriftAssertion,
      HeartbeatMaxIntervalAssertion,
      HeartbeatPayloadContainsAssertion,
      HeartbeatReceivedAssertion,
      IcmpPacketLossAssertion,
      IcmpReachableAssertion,
      IcmpResponseTimeAssertion,
      IcmpResponseTimeWarnAssertion,
      JsonPathAssertion,
      McpConnectsAssertion,
      McpHasCapabilityAssertion,
      McpMinToolsAssertion,
      McpProtocolVersionAssertion,
      McpResponseTimeAssertion,
      McpResponseTimeWarnAssertion,
      McpToolAvailableAssertion,
      McpToolCountChangedAssertion,
      RedirectCountAssertion,
      RedirectTargetAssertion,
      RegexBodyAssertion,
      ResponseSizeAssertion,
      ResponseTimeAssertion,
      ResponseTimeWarnAssertion,
      SslExpiryAssertion,
      StatusCodeAssertion,
      TcpConnectsAssertion,
      TcpResponseTimeAssertion,
      TcpResponseTimeWarnAssertion,
    ]),
    severity: z.enum(["fail", "warn"]).nullish(),
  })
  .strict();
const UpdateMonitorAuthRequest = z
  .object({
    config: z.discriminatedUnion("type", [ApiKeyAuthConfig, BasicAuthConfig, BearerAuthConfig, HeaderAuthConfig]),
  })
  .strict();
const SetMonitorAuthRequest = z
  .object({
    config: z.discriminatedUnion("type", [ApiKeyAuthConfig, BasicAuthConfig, BearerAuthConfig, HeaderAuthConfig]),
  })
  .strict();
const BulkMonitorActionRequest = z
  .object({
    monitorIds: z.array(z.string().uuid()).max(200),
    action: z.enum([
      "PAUSE",
      "RESUME",
      "DELETE",
      "ADD_TAG",
      "REMOVE_TAG",
      "UPDATE_SCHEDULE",
      "RUN",
      "MUTE",
      "UNMUTE",
      "ACKNOWLEDGE",
    ]),
    tagIds: z.array(z.string().uuid()).nullish(),
    newTags: z.array(NewTagRequest).nullish(),
    frequencySeconds: z.number().int().gte(10).lte(86400).nullish(),
    overlay: MonitorOverlayRequest.nullish(),
  })
  .strict();
const MonitorTestRequest = z
  .object({
    type: z.enum([
      "HTTP",
      "DNS",
      "MCP_SERVER",
      "TCP",
      "ICMP",
      "HEARTBEAT",
      "BROWSER",
      "MULTI_STEP_API",
    ]),
    config: z
      .union([
        DnsMonitorConfig,
        HeartbeatMonitorConfig,
        HttpMonitorConfig,
        IcmpMonitorConfig,
        McpServerMonitorConfig,
        ScriptMonitorConfig,
        TcpMonitorConfig,
      ])
      .nullish(),
    assertions: z.array(CreateAssertionRequest).nullish(),
    environmentId: z.string().uuid().nullish(),
    code: MonitorCodeSpec.nullish(),
    session: RunSessionContext.nullish(),
    region: z.string().min(0).max(64).nullish(),
  })
  .strict();
const ValidateMonitorsRequest = z
  .object({ monitors: z.array(CreateMonitorRequest).min(1).max(100) })
  .strict();
const MatchRule = z
  .object({
    type: z.enum([
      "severity_gte",
      "monitor_id_in",
      "region_in",
      "incident_status",
      "monitor_type_in",
      "service_id_in",
      "resource_group_id_in",
      "component_name_in",
      "monitor_tag_in",
    ]),
    value: z.string().nullish(),
    monitorIds: z.array(z.string().uuid()).nullish(),
    regions: z.array(z.string()).nullish(),
    values: z.array(z.string()).nullish(),
  })
  .strict();
const EscalationStep = z
  .object({
    delayMinutes: z.number().int().gte(0),
    channelIds: z.array(z.string().uuid()).min(1),
    requireAck: z.boolean().nullish(),
    repeatIntervalSeconds: z.number().int().gte(1).nullish(),
  })
  .strict();
const EscalationChain = z
  .object({
    steps: z.array(EscalationStep).min(1),
    onResolve: z.string().nullish(),
    onReopen: z.string().nullish(),
  })
  .strict();
const CreateNotificationPolicyRequest = z
  .object({
    name: z.string().min(0).max(255),
    description: z.string().min(0).max(500).nullish(),
    matchRules: z.array(MatchRule).nullish(),
    escalation: EscalationChain,
    enabled: z.boolean().nullish().default(true),
    priority: z.number().int().nullish().default(0),
  })
  .strict();
const UpdateNotificationPolicyRequest = z
  .object({
    name: z.string().min(0).max(255).nullable(),
    description: z.string().min(0).max(500).nullable(),
    matchRules: z.array(MatchRule).nullable(),
    escalation: EscalationChain.nullable(),
    enabled: z.boolean().nullable(),
    priority: z.number().int().nullable(),
  })
  .partial()
  .strict();
const TestNotificationPolicyRequest = z
  .object({
    severity: z.string().nullable(),
    monitorId: z.string().uuid().nullable(),
    regions: z.array(z.string()).nullable(),
    eventType: z.string().nullable(),
    monitorType: z.string().nullable(),
    serviceId: z.string().uuid().nullable(),
    componentName: z.string().nullable(),
    resourceGroupIds: z.array(z.string().uuid()).nullable(),
  })
  .partial()
  .strict();
const UpdateOrgDetailsRequest = z
  .object({
    name: z.string().min(0).max(200),
    email: z.string().min(1).email(),
    size: z.string().min(0).max(50).nullish(),
    industry: z.string().min(0).max(100).nullish(),
    websiteUrl: z.string().min(0).max(255).nullish(),
  })
  .strict();
const CreateSsoConnectionRequest = z
  .object({
    name: z.string().min(0).max(120),
    signInScope: z.enum(["ROUTED_DOMAINS", "ANY_IDP_USER"]).nullish(),
    provider: z.enum(["ENTRA", "OKTA", "GOOGLE", "OTHER"]).nullish(),
  })
  .strict();
const UpdateSsoConnectionRequest = z
  .object({
    name: z.string().min(1).max(120).nullable(),
    enabled: z.boolean().nullable(),
    spEntityId: z.string().nullable(),
    acsUrl: z.string().nullable(),
    signInScope: z.enum(["ROUTED_DOMAINS", "ANY_IDP_USER"]).nullable(),
    provider: z.enum(["ENTRA", "OKTA", "GOOGLE", "OTHER"]).nullable(),
  })
  .partial()
  .strict();
const AddSsoCertificateRequest = z
  .object({ certificate: z.string().min(0).max(16384) })
  .strict();
const AddSsoDomainRequest = z
  .object({ domain: z.string().min(0).max(253) })
  .strict();
const SetIdpMetadataRequest = z
  .object({
    xml: z.string().min(0).max(1048576).nullable(),
    url: z.string().nullable(),
  })
  .partial()
  .strict();
const CreateOrgSsoRoleMappingRequest = z
  .object({
    idpGroup: z.string().min(0).max(256),
    role: z.enum(["OWNER", "ADMIN", "MEMBER", "INCIDENT_AUTHOR", "VIEWER"]),
  })
  .strict();
const UpdateOrgSsoRoleMappingRequest = z
  .object({
    idpGroup: z.string().min(1).max(256).nullable(),
    role: z
      .enum(["OWNER", "ADMIN", "MEMBER", "INCIDENT_AUTHOR", "VIEWER"])
      .nullable(),
  })
  .partial()
  .strict();
const PreviewOrgSsoRoleMappingRequest = z
  .object({
    mappingId: z.string().uuid(),
    role: z
      .enum(["OWNER", "ADMIN", "MEMBER", "INCIDENT_AUTHOR", "VIEWER"])
      .nullish(),
  })
  .strict();
const UpdateOrgSsoSettingsRequest = z
  .object({
    enforced: z.boolean().nullable(),
    jitEnabled: z.boolean().nullable(),
    defaultRole: z
      .enum(["OWNER", "ADMIN", "MEMBER", "INCIDENT_AUTHOR", "VIEWER"])
      .nullable(),
    groupAttribute: z.string().min(1).max(512).nullable(),
  })
  .partial()
  .strict();
const RetryStrategy = z
  .object({
    type: z.string(),
    maxRetries: z.number().int(),
    interval: z.number().int(),
  })
  .strict();
const CreateResourceGroupRequest = z
  .object({
    name: z.string().min(0).max(255),
    description: z.string().min(0).max(500).nullish(),
    alertPolicyId: z.string().uuid().nullish(),
    alertChannelIds: z.array(z.string().uuid()).nullish(),
    defaultFrequency: z.number().int().gte(30).lte(86400).nullish(),
    defaultRegions: z.array(z.string()).nullish(),
    defaultRetryStrategy: RetryStrategy.nullish(),
    defaultAlertChannels: z.array(z.string().uuid()).nullish(),
    defaultEnvironmentId: z.string().uuid().nullish(),
    healthThresholdType: z.enum(["COUNT", "PERCENTAGE"]).nullish(),
    healthThresholdValue: z.number().gte(0).lte(100).nullish(),
    suppressMemberAlerts: z.boolean().nullish(),
    confirmationDelaySeconds: z.number().int().gte(0).lte(600).nullish(),
    recoveryCooldownMinutes: z.number().int().gte(0).lte(60).nullish(),
    managedBy: z
      .enum(["DASHBOARD", "CLI", "TERRAFORM", "MCP", "API", "GIT"])
      .nullish(),
  })
  .strict();
const UpdateResourceGroupRequest = z
  .object({
    name: z.string().min(0).max(255),
    description: z.string().min(0).max(500).nullish(),
    alertPolicyId: z.string().uuid().nullish(),
    alertChannelIds: z.array(z.string().uuid()).nullish(),
    defaultFrequency: z.number().int().gte(30).lte(86400).nullish(),
    defaultRegions: z.array(z.string()).nullish(),
    defaultRetryStrategy: RetryStrategy.nullish(),
    defaultAlertChannels: z.array(z.string().uuid()).nullish(),
    defaultEnvironmentId: z.string().uuid().nullish(),
    healthThresholdType: z.enum(["COUNT", "PERCENTAGE"]).nullish(),
    healthThresholdValue: z.number().gte(0).lte(100).nullish(),
    suppressMemberAlerts: z.boolean().nullish(),
    confirmationDelaySeconds: z.number().int().gte(0).lte(600).nullish(),
    recoveryCooldownMinutes: z.number().int().gte(0).lte(60).nullish(),
    managedBy: z
      .enum(["DASHBOARD", "CLI", "TERRAFORM", "MCP", "API", "GIT"])
      .nullish(),
  })
  .strict();
const AddResourceGroupMemberRequest = z
  .object({
    memberType: z
      .string()
      .min(1)
      .regex(/monitor|service/),
    memberId: z.string().uuid(),
  })
  .strict();
const EvidencePurgeRequest = z
  .object({ reason: z.string().min(0).max(500) })
  .strict();
const NearestOtherRegion = z
  .object({
    runId: z.string().uuid(),
    region: z.string().min(1),
    finishedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const CaptureCompareDto = z
  .object({
    thisArtifactId: z.string().uuid(),
    baselineArtifactId: z.string().uuid().nullish(),
    baselineRunId: z.string().uuid().nullish(),
    baselineKind: z.literal("last_pass_this_step_this_region"),
    emptyReason: z.string().nullish(),
    nearestOtherRegion: NearestOtherRegion.nullish(),
  })
  .passthrough();
const SingleValueResponseCaptureCompareDto = z
  .object({ data: CaptureCompareDto })
  .passthrough();
const ConsoleGroupDto = z
  .object({
    level: z.string().min(1),
    text: z.string().min(1),
    count: z.number().int(),
    sourceUrl: z.string().min(1),
    stepIdFirst: z.string().nullish(),
    stepIdLast: z.string().nullish(),
  })
  .passthrough();
const ConsoleLineDto = z
  .object({
    id: z.string().min(1),
    stepId: z.string().nullish(),
    level: z.string().min(1),
    text: z.string().min(1),
    sourceUrl: z.string().min(1),
    lineNumber: z.number().int(),
    columnNumber: z.number().int(),
    ts: z.string().min(1),
  })
  .passthrough();
const RunConsoleDto = z
  .object({
    state: z.string().min(1),
    reason: z.string().nullish(),
    groups: z.array(ConsoleGroupDto),
    lines: z.array(ConsoleLineDto).nullish(),
  })
  .passthrough();
const SingleValueResponseRunConsoleDto = z
  .object({ data: RunConsoleDto })
  .passthrough();
const Row = z
  .object({
    index: z.number().int(),
    title: z.string().min(1),
    thisDurationMs: z.number().int().nullish(),
    baselineDurationMs: z.number().int().nullish(),
    deltaMs: z.number().int().nullish(),
    verdict: z.string(),
  })
  .passthrough();
const CodeSourceWireResponse = z
  .object({
    repo: z.string().min(0).max(512).nullable(),
    branch: z.string().min(0).max(255).nullable(),
    commit: z.string().min(0).max(64).nullable(),
    file: z.string().min(0).max(512).nullable(),
  })
  .partial()
  .passthrough();
const RevisionLiveStatsDto = z
  .object({ runs: z.number().int(), failed: z.number().int() })
  .passthrough();
const RevisionReferenceDto = z
  .object({ id: z.string().uuid(), number: z.number().int() })
  .passthrough();
const RevisionDto = z
  .object({
    id: z.string().uuid(),
    definitionId: z.string().uuid(),
    number: z.number().int(),
    digest: z.string().min(1),
    entrypoint: z.string().min(1),
    files: z.array(z.string()),
    keys: z.array(z.string()),
    downloadUntil: z.string().datetime({ offset: true }).nullish(),
    purgedAt: z.string().datetime({ offset: true }).nullish(),
    gitSha: z.string().nullish(),
    gitMessage: z.string().nullish(),
    gitFile: z.string().nullish(),
    authoredBy: z.string().nullish(),
    source: CodeSourceWireResponse.nullish(),
    createdAt: z.string().datetime({ offset: true }),
    state: z.string().nullish(),
    testRunId: z.string().uuid().nullish(),
    testOutcome: z.string().nullish(),
    liveStats: RevisionLiveStatsDto.nullish(),
    expiresAt: z.string().datetime({ offset: true }).nullish(),
    createdByKind: z.string().nullish(),
    baseRevision: RevisionReferenceDto.nullish(),
  })
  .passthrough();
const PickerItem = z
  .object({
    runId: z.string().uuid(),
    revisionId: z.string().uuid(),
    finishedAt: z.string().datetime({ offset: true }),
    region: z.string().nullish(),
    outcome: z.string().nullish(),
    revision: RevisionDto.nullish(),
  })
  .passthrough();
const RunDiffDto = z
  .object({
    baselineRunId: z.string().uuid().nullish(),
    baselineKind: z.string(),
    readsAs: z.string().min(1),
    rows: z.array(Row),
    picker: z.array(PickerItem),
    nearestOtherRegion: NearestOtherRegion.nullish(),
  })
  .passthrough();
const SingleValueResponseRunDiffDto = z.object({ data: RunDiffDto }).passthrough();
const CreateSecretRequest = z
  .object({
    key: z.string().min(0).max(255),
    value: z.string().min(0).max(32768),
    environmentId: z.string().uuid().nullish(),
  })
  .strict();
const UpdateSecretRequest = z
  .object({ value: z.string().min(0).max(32768) })
  .strict();
const WriteSecretEnvironmentValueRequest = z
  .object({ value: z.string().min(1) })
  .strict();
const CreateSenderDomainRequest = z
  .object({ domain: z.string().min(0).max(253) })
  .strict();
const UpdateServiceSubscriptionRequest = z
  .object({
    alertSensitivity: z
      .string()
      .regex(/ALL|AWARENESS|INCIDENTS_ONLY|MAJOR_ONLY/)
      .nullable(),
    alertChannelIds: z.array(z.string().uuid()).nullable(),
  })
  .partial()
  .strict();
const UpdateAlertSensitivityRequest = z
  .object({
    alertSensitivity: z
      .string()
      .min(1)
      .regex(/ALL|AWARENESS|INCIDENTS_ONLY|MAJOR_ONLY/),
  })
  .strict();
const ServiceSubscribeRequest = z
  .object({
    componentId: z.string().uuid().nullable(),
    alertSensitivity: z
      .string()
      .regex(/ALL|AWARENESS|INCIDENTS_ONLY|MAJOR_ONLY/)
      .nullable(),
    alertChannelIds: z.array(z.string().uuid()).nullable(),
  })
  .partial()
  .strict();
const CreateStatusPageGroupRequest = z
  .object({
    name: z.string().min(0).max(255),
    slug: z
      .string()
      .min(3)
      .max(63)
      .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/),
    mode: z.enum(["SEPARATE", "UNIFIED"]).nullish(),
  })
  .strict();
const UpdateStatusPageGroupRequest = z
  .object({
    name: z.string().min(1).max(255).nullable(),
    mode: z.enum(["SEPARATE", "UNIFIED"]).nullable(),
  })
  .partial()
  .strict();
const SetStatusPageGroupDefaultPageRequest = z
  .object({ statusPageId: z.string().uuid() })
  .strict();
const AddCustomDomainRequest = z
  .object({
    hostname: z
      .string()
      .min(0)
      .max(255)
      .regex(
        /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/
      ),
  })
  .strict();
const AddStatusPageGroupMemberRequest = z
  .object({ statusPageId: z.string().uuid(), key: z.string().min(0).max(64) })
  .strict();
const UpdateStatusPageGroupMemberRequest = z
  .object({ key: z.string().min(0).max(64) })
  .strict();
const ReorderStatusPageGroupMembersRequest = z
  .object({ statusPageIds: z.array(z.string().uuid()).min(1) })
  .strict();
const StatusPageBranding = z
  .object({
    logoUrl: z
      .string()
      .min(0)
      .max(2048)
      .regex(/^https:\/\/.*/)
      .nullable(),
    faviconUrl: z
      .string()
      .min(0)
      .max(2048)
      .regex(/^https?:\/\/.*/)
      .nullable(),
    brandColor: z
      .string()
      .min(0)
      .max(30)
      .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/)
      .nullable(),
    pageBackground: z
      .string()
      .min(0)
      .max(30)
      .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/)
      .nullable(),
    cardBackground: z
      .string()
      .min(0)
      .max(30)
      .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/)
      .nullable(),
    textColor: z
      .string()
      .min(0)
      .max(30)
      .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/)
      .nullable(),
    borderColor: z
      .string()
      .min(0)
      .max(30)
      .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/)
      .nullable(),
    headerStyle: z.string().min(0).max(50).nullable(),
    theme: z.string().min(0).max(50).nullable(),
    reportUrl: z
      .string()
      .min(0)
      .max(2048)
      .regex(/^https?:\/\/.*/)
      .nullable(),
    hidePoweredBy: z.boolean().default(false),
    showSubscribeButton: z.boolean().default(true),
    noIndex: z.boolean().default(false),
    timeZone: z.string().min(0).max(64).nullable(),
    customCss: z.string().min(0).max(50000).nullable(),
    customHeadHtml: z.string().min(0).max(50000).nullable(),
  })
  .partial()
  .strict();
const StatusPageEmailSenderRequest = z
  .object({
    senderDomainId: z.string().uuid().nullable(),
    fromLocalPart: z.string().min(0).max(64).nullable(),
    fromName: z.string().min(0).max(100).nullable(),
    replyTo: z.string().min(0).max(254).nullable(),
  })
  .partial()
  .strict();
const CreateStatusPageRequest = z
  .object({
    name: z.string().min(0).max(255),
    slug: z
      .string()
      .min(3)
      .max(63)
      .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/),
    description: z.string().min(0).max(500).nullish(),
    branding: StatusPageBranding.nullish(),
    visibility: z
      .enum(["PUBLIC", "PASSWORD", "IP_RESTRICTED", "LOGIN_REQUIRED"])
      .nullish(),
    enabled: z.boolean().nullish(),
    incidentMode: z.enum(["MANUAL", "REVIEW", "AUTOMATIC"]).nullish(),
    managedBy: z
      .enum(["DASHBOARD", "CLI", "TERRAFORM", "MCP", "API", "GIT"])
      .nullish(),
    unresolvedReminderMinutes: z.number().int().nullish(),
    emailSender: StatusPageEmailSenderRequest.nullish(),
  })
  .strict();
const UpdateStatusPageRequest = z
  .object({
    name: z.string().min(0).max(255).nullable(),
    description: z.string().min(0).max(500).nullable(),
    branding: StatusPageBranding.nullable(),
    visibility: z
      .enum(["PUBLIC", "PASSWORD", "IP_RESTRICTED", "LOGIN_REQUIRED"])
      .nullable(),
    emailSignIn: z.enum(["PASSWORD", "MAGIC_LINK"]).nullable(),
    clearEmailSignIn: z.boolean().nullable(),
    enabled: z.boolean().nullable(),
    incidentMode: z.enum(["MANUAL", "REVIEW", "AUTOMATIC"]).nullable(),
    managedBy: z
      .enum(["DASHBOARD", "CLI", "TERRAFORM", "MCP", "API", "GIT"])
      .nullable(),
    subscriberChannels: z
      .array(z.enum(["EMAIL", "SMS", "WEBHOOK", "TEAMS"]))
      .max(3)
      .nullable(),
    confirmPublic: z.boolean().nullable(),
    confirmConvertSubscribers: z.boolean().nullable(),
    unresolvedReminderMinutes: z.number().int().nullable(),
    emailSender: StatusPageEmailSenderRequest.nullable(),
    ssoRoutingMode: z.enum(["EMAIL_DOMAIN", "BUTTONS"]).nullable(),
  })
  .partial()
  .strict();
const UpdateStatusPageAccessPolicyRequest = z
  .object({
    sessionAbsoluteTtlSeconds: z.number().int().gte(3600).lte(7776000),
    sessionIdleTtlSeconds: z.number().int().gte(300).lte(7776000),
  })
  .strict();
const CreateStatusPageAudienceRequest = z
  .object({
    name: z.string(),
    componentIds: z.array(z.string().uuid()).nullish(),
    componentGroupIds: z.array(z.string().uuid()).nullish(),
    emails: z.array(z.string()).nullish(),
    domains: z.array(z.string()).nullish(),
  })
  .strict();
const UpdateStatusPageAudienceRequest = z
  .object({
    name: z.string().nullable(),
    componentIds: z.array(z.string().uuid()).nullable(),
    componentGroupIds: z.array(z.string().uuid()).nullable(),
    emails: z.array(z.string()).nullable(),
    domains: z.array(z.string()).nullable(),
  })
  .partial()
  .strict();
const CreateStatusPageComponentRequest = z
  .object({
    name: z.string().min(0).max(255),
    description: z.string().min(0).max(500).nullish(),
    type: z.enum(["MONITOR", "GROUP", "STATIC", "DEPENDENCY"]),
    monitorId: z.string().uuid().nullish(),
    resourceGroupId: z.string().uuid().nullish(),
    serviceSubscriptionId: z.string().uuid().nullish(),
    groupId: z.string().uuid().nullish(),
    showUptime: z.boolean().nullish(),
    displayOrder: z.number().int().nullish(),
    excludeFromOverall: z.boolean().nullish(),
    startDate: z.string().nullish(),
  })
  .strict();
const UpdateStatusPageComponentRequest = z
  .object({
    name: z.string().min(0).max(255).nullable(),
    description: z.string().min(0).max(500).nullable(),
    groupId: z.string().uuid().nullable(),
    removeFromGroup: z.boolean().nullable(),
    showUptime: z.boolean().nullable(),
    displayOrder: z.number().int().nullable(),
    excludeFromOverall: z.boolean().nullable(),
    startDate: z.string().nullable(),
  })
  .partial()
  .strict();
const SetStatusPageAudiencesRequest = z
  .object({ audienceIds: z.array(z.string().uuid()).max(50) })
  .strict();
const SetStatusPageComponentOverrideRequest = z
  .object({
    status: z.enum([
      "OPERATIONAL",
      "DEGRADED_PERFORMANCE",
      "PARTIAL_OUTAGE",
      "MAJOR_OUTAGE",
      "UNDER_MAINTENANCE",
    ]),
    reason: z.string().min(0).max(2000).nullish(),
    expiresAt: z.string().datetime({ offset: true }).nullish(),
  })
  .strict();
const ComponentPosition = z
  .object({
    componentId: z.string().uuid(),
    displayOrder: z.number().int(),
    groupId: z.string().uuid().nullish(),
  })
  .strict();
const ReorderComponentsRequest = z
  .object({ positions: z.array(ComponentPosition).min(1) })
  .strict();
const BulkDeactivateEndUsersRequest = z
  .object({ emails: z.array(z.string().min(0).max(320)).max(1000) })
  .strict();
const BulkSignOutEndUsersRequest = z
  .object({ emails: z.array(z.string().min(0).max(320)).max(1000) })
  .strict();
const InviteStatusPageEndUsersRequest = z
  .object({ emails: z.array(z.string()).max(100) })
  .strict();
const StreamingResponseBody = z.object({}).partial().passthrough();
const CreateStatusPageComponentGroupRequest = z
  .object({
    name: z.string().min(0).max(255),
    description: z.string().min(0).max(500).nullish(),
    displayOrder: z.number().int().nullish(),
    defaultOpen: z.boolean().nullish(),
  })
  .strict();
const UpdateStatusPageComponentGroupRequest = z
  .object({
    name: z.string().min(0).max(255).nullable(),
    description: z.string().min(0).max(500).nullable(),
    displayOrder: z.number().int().nullable(),
    defaultOpen: z.boolean().nullable(),
  })
  .partial()
  .strict();
const AffectedComponent = z
  .object({
    componentId: z.string().uuid(),
    status: z.enum([
      "OPERATIONAL",
      "DEGRADED_PERFORMANCE",
      "PARTIAL_OUTAGE",
      "MAJOR_OUTAGE",
      "UNDER_MAINTENANCE",
    ]),
  })
  .strict();
const CreateStatusPageIncidentRequest = z
  .object({
    title: z.string().min(0).max(500),
    status: z
      .enum(["INVESTIGATING", "IDENTIFIED", "MONITORING", "RESOLVED"])
      .nullish(),
    impact: z.enum(["NONE", "MINOR", "MAJOR", "CRITICAL"]),
    body: z.string().min(1),
    affectedComponents: z.array(AffectedComponent).nullish(),
    notifySubscribers: z.boolean().nullish(),
    monitoringIncidentId: z.string().uuid().nullish(),
    templateId: z.string().uuid().nullish(),
    backfill: z.boolean().nullish(),
    startedAt: z.string().datetime({ offset: true }).nullish(),
    resolvedAt: z.string().datetime({ offset: true }).nullish(),
    audienceIds: z.array(z.string().uuid()).max(50).nullish(),
  })
  .strict();
const UpdateStatusPageIncidentRequest = z
  .object({
    title: z.string().min(0).max(500).nullable(),
    status: z
      .enum(["INVESTIGATING", "IDENTIFIED", "MONITORING", "RESOLVED"])
      .nullable(),
    impact: z.enum(["NONE", "MINOR", "MAJOR", "CRITICAL"]).nullable(),
    affectedComponents: z.array(AffectedComponent).nullable(),
    postmortemBody: z.string().nullable(),
    postmortemUrl: z
      .string()
      .min(0)
      .max(2048)
      .regex(/^$|^https?:\/\/.*/)
      .nullable(),
    published: z.boolean().nullable(),
    scheduledFor: z.string().datetime({ offset: true }).nullable(),
    scheduledUntil: z.string().datetime({ offset: true }).nullable(),
    autoResolve: z.boolean().nullable(),
    reminderLeadMinutes: z
      .array(z.number().int().gte(5).lte(20160))
      .max(5)
      .nullable(),
    notifySubscribersOfPostmortem: z.boolean().nullable(),
    audienceIds: z.array(z.string().uuid()).max(50).nullable(),
  })
  .partial()
  .strict();
const PublishStatusPageIncidentRequest = z
  .object({
    title: z.string().min(0).max(500).nullable(),
    impact: z.enum(["NONE", "MINOR", "MAJOR", "CRITICAL"]).nullable(),
    status: z
      .enum(["INVESTIGATING", "IDENTIFIED", "MONITORING", "RESOLVED"])
      .nullable(),
    body: z.string().nullable(),
    affectedComponents: z.array(AffectedComponent).nullable(),
    notifySubscribers: z.boolean().nullable(),
    audienceIds: z.array(z.string().uuid()).max(50).nullable(),
  })
  .partial()
  .strict();
const CreateStatusPageIncidentUpdateRequest = z
  .object({
    status: z.enum(["INVESTIGATING", "IDENTIFIED", "MONITORING", "RESOLVED"]),
    body: z.string().min(1),
    notifySubscribers: z.boolean().nullish(),
    affectedComponents: z.array(AffectedComponent).nullish(),
    createdAt: z.string().datetime({ offset: true }).nullish(),
  })
  .strict();
const UpdateStatusPageIncidentUpdateRequest = z
  .object({
    body: z.string().min(0).max(10000),
    status: z
      .enum(["INVESTIGATING", "IDENTIFIED", "MONITORING", "RESOLVED"])
      .nullish(),
  })
  .strict();
const PageSection = z
  .object({
    groupId: z.string().uuid().nullish(),
    componentId: z.string().uuid().nullish(),
    pageOrder: z.number().int(),
  })
  .strict();
const GroupComponentOrder = z
  .object({
    groupId: z.string().uuid(),
    positions: z.array(ComponentPosition).min(1),
  })
  .strict();
const ReorderPageLayoutRequest = z
  .object({
    sections: z.array(PageSection).min(1),
    groupOrders: z.array(GroupComponentOrder).nullish(),
  })
  .strict();
const CreateStatusPageMaintenanceRequest = z
  .object({
    title: z.string().min(0).max(500),
    status: z
      .enum(["INVESTIGATING", "IDENTIFIED", "MONITORING", "RESOLVED"])
      .nullish(),
    impact: z.enum(["NONE", "MINOR", "MAJOR", "CRITICAL"]),
    body: z.string().min(1),
    affectedComponents: z.array(AffectedComponent).nullish(),
    scheduledFor: z.string().datetime({ offset: true }),
    scheduledUntil: z.string().datetime({ offset: true }).nullish(),
    autoResolve: z.boolean().nullish(),
    notifySubscribers: z.boolean().nullish(),
    templateId: z.string().uuid().nullish(),
    reminderLeadMinutes: z
      .array(z.number().int().gte(5).lte(20160))
      .max(5)
      .nullish(),
    audienceIds: z.array(z.string().uuid()).max(50).nullish(),
  })
  .strict();
const AdminAddSubscriberRequest = z
  .object({
    email: z.string().min(0).max(320).email().nullable(),
    channel: z.enum(["EMAIL", "SMS", "WEBHOOK", "TEAMS"]).nullable(),
    destination: z.string().min(0).max(2048).nullable(),
    componentIds: z.array(z.string().uuid()).nullable(),
    requireConfirmation: z.boolean().nullable(),
    componentGroupIds: z.array(z.string().uuid()).max(100).nullable(),
  })
  .partial()
  .strict();
const UpdateSubscriberRequest = z
  .object({
    componentIds: z.array(z.string().uuid()).max(500),
    componentGroupIds: z.array(z.string().uuid()).max(100).nullish(),
  })
  .strict();
const BulkDeleteSubscribersRequest = z
  .object({ subscriberIds: z.array(z.string().uuid()).min(1).max(1000) })
  .strict();
const BulkUpdateSubscriberScopeRequest = z
  .object({
    subscriberIds: z.array(z.string().uuid()).min(1).max(1000),
    componentIds: z.array(z.string().uuid()).max(500).nullish(),
    componentGroupIds: z.array(z.string().uuid()).max(100).nullish(),
  })
  .strict();
const ImportSubscriberRow = z
  .object({
    channel: z.enum(["EMAIL", "SMS", "WEBHOOK", "TEAMS"]),
    destination: z.string().min(0).max(2048),
    componentIds: z.array(z.string().uuid()).max(500).nullish(),
    componentGroupIds: z.array(z.string().uuid()).max(100).nullish(),
  })
  .strict();
const ImportSubscribersRequest = z
  .object({ rows: z.array(ImportSubscriberRow).min(1).max(5000) })
  .strict();
const StatusPageTemplateComponent = z
  .object({
    componentId: z.string().uuid(),
    status: z.enum([
      "OPERATIONAL",
      "DEGRADED_PERFORMANCE",
      "PARTIAL_OUTAGE",
      "MAJOR_OUTAGE",
      "UNDER_MAINTENANCE",
    ]),
  })
  .strict();
const StatusPageTemplateStage = z
  .object({
    body: z.string().min(0).max(10000),
    components: z.array(StatusPageTemplateComponent).max(200).nullish(),
  })
  .strict();
const StatusPageTemplateRequest = z
  .object({
    kind: z.enum(["INCIDENT", "MAINTENANCE"]),
    name: z.string().min(0).max(120),
    title: z.string().min(0).max(500),
    impact: z.enum(["NONE", "MINOR", "MAJOR", "CRITICAL"]).nullish(),
    initialStatus: z
      .enum(["INVESTIGATING", "IDENTIFIED", "MONITORING", "RESOLVED"])
      .nullish(),
    components: z.array(StatusPageTemplateComponent).max(200).nullish(),
    stages: z.record(StatusPageTemplateStage.nullable()).nullish(),
    notifySubscribers: z.boolean().nullish(),
    defaultDurationMinutes: z.number().int().gte(1).lte(10080).nullish(),
    autoResolve: z.boolean().nullish(),
    reminderLeadMinutes: z
      .array(z.number().int().gte(5).lte(20160))
      .max(5)
      .nullish(),
  })
  .strict();
const RenderStatusPageTemplateRequest = z
  .object({
    stage: z
      .enum(["INVESTIGATING", "IDENTIFIED", "MONITORING", "RESOLVED"])
      .nullable(),
    scheduledFor: z.string().datetime({ offset: true }).nullable(),
    scheduledUntil: z.string().datetime({ offset: true }).nullable(),
  })
  .partial()
  .strict();
const CreateTagRequest = z
  .object({
    name: z.string().min(0).max(100),
    color: z
      .string()
      .regex(/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/)
      .nullish(),
  })
  .strict();
const UpdateTagRequest = z
  .object({
    name: z.string().min(0).max(100).nullable(),
    color: z
      .string()
      .regex(/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/)
      .nullable(),
  })
  .partial()
  .strict();
const InboundWebhookHttpResponsePatch = z
  .object({
    status: z.number().int().gte(200).lte(599).nullable(),
    headers: z.record(z.string().nullable()).nullable(),
    body: z.string().min(0).max(65536).nullable(),
    contentType: z.string().nullable(),
    delayMs: z.number().int().gte(0).lte(30000).nullable(),
  })
  .partial()
  .strict();
const CreateWebhookInboxRequest = z
  .object({
    name: z.string().min(0).max(200),
    status: z.enum(["active", "disabled"]).nullish(),
    httpResponse: InboundWebhookHttpResponsePatch.nullish(),
    cors: z.boolean().nullish(),
    retentionDays: z.number().int().gte(1).lte(3650).nullish(),
    maxEvents: z.number().int().gte(1).lte(100000).nullish(),
  })
  .strict();
const UpdateWebhookInboxRequest = z
  .object({
    name: z.string().min(0).max(200).nullable(),
    status: z.enum(["active", "disabled"]).nullable(),
    httpResponse: InboundWebhookHttpResponsePatch.nullable(),
    cors: z.boolean().nullable(),
    retentionDays: z.number().int().gte(1).lte(3650).nullable(),
    maxEvents: z.number().int().gte(1).lte(100000).nullable(),
  })
  .partial()
  .strict();
const WaitHttpMatchers = z
  .object({ method: z.string().nullable(), pathPrefix: z.string().nullable() })
  .partial()
  .strict();
const WaitWebhookEventRequest = z
  .object({
    timeoutMs: z.number().int().nullable(),
    receivedAfter: z.string().datetime({ offset: true }).nullable(),
    http: WaitHttpMatchers.nullable(),
  })
  .partial()
  .strict();
const CreateWebhookEndpointRequest = z
  .object({
    url: z.string().min(0).max(2048),
    description: z.string().min(0).max(255).nullish(),
    subscribedEvents: z
      .array(
        z.enum([
          "monitor.created",
          "monitor.updated",
          "monitor.deleted",
          "incident.created",
          "incident.resolved",
          "incident.reopened",
          "service.status_changed",
          "service.component_changed",
          "service.incident_created",
          "service.incident_updated",
          "service.incident_resolved",
        ])
      )
      .min(1),
  })
  .strict();
const UpdateWebhookEndpointRequest = z
  .object({
    url: z.string().min(0).max(2048).nullable(),
    description: z.string().min(0).max(255).nullable(),
    subscribedEvents: z
      .array(
        z.enum([
          "monitor.created",
          "monitor.updated",
          "monitor.deleted",
          "incident.created",
          "incident.resolved",
          "incident.reopened",
          "service.status_changed",
          "service.component_changed",
          "service.incident_created",
          "service.incident_updated",
          "service.incident_resolved",
        ])
      )
      .nullable(),
    enabled: z.boolean().nullable(),
  })
  .partial()
  .strict();
const TestWebhookEndpointRequest = z
  .object({ eventType: z.string().nullable() })
  .partial()
  .strict();
const CreateWorkspaceRequest = z.object({ name: z.string().min(1) }).strict();
const UpdateWorkspaceRequest = z
  .object({ name: z.string().min(0).max(200) })
  .strict();
const UpdateWorkspaceRuntimeRequest = z
  .object({
    runtimeId: z
      .string()
      .min(0)
      .max(32)
      .regex(/^[A-Za-z0-9._-]+$/)
      .nullable(),
  })
  .partial()
  .strict();
const AlertDeliveryDto = z
  .object({
    id: z.string().uuid(),
    incidentId: z.string().uuid(),
    dispatchId: z.string().uuid().nullish(),
    channelId: z.string().uuid(),
    channel: z.string(),
    channelType: z.string(),
    status: z.string(),
    eventType: z.string(),
    route: z.string().nullish(),
    stepNumber: z.number().int(),
    fireCount: z.number().int(),
    attemptCount: z.number().int(),
    lastAttemptAt: z.string().datetime({ offset: true }).nullish(),
    nextRetryAt: z.string().datetime({ offset: true }).nullish(),
    deliveredAt: z.string().datetime({ offset: true }).nullish(),
    errorMessage: z.string().nullish(),
    createdAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const NotificationDispatchDto = z
  .object({
    id: z.string().uuid(),
    incidentId: z.string().uuid(),
    incidentTitle: z.string().nullish(),
    policyId: z.string().uuid(),
    policyName: z.string().nullish(),
    status: z.string(),
    completionReason: z.string().nullish(),
    currentStep: z.number().int(),
    totalSteps: z.number().int().nullish(),
    acknowledgedAt: z.string().datetime({ offset: true }).nullish(),
    acknowledgedBy: z.string().nullish(),
    acknowledgedVia: z.string().nullish(),
    matchedRules: z.array(z.string()).nullish(),
    nextEscalationAt: z.string().datetime({ offset: true }).nullish(),
    lastNotifiedAt: z.string().datetime({ offset: true }).nullish(),
    deliveries: z.array(AlertDeliveryDto),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const SkippedDispatch = z
  .object({
    id: z.string().uuid(),
    status: z.string(),
    reason: z.string().min(1),
  })
  .passthrough();
const AcknowledgeAllIncidentsResponse = z
  .object({
    acknowledged: z.array(NotificationDispatchDto),
    skipped: z.array(SkippedDispatch),
  })
  .passthrough();
const UserDto = z
  .object({
    id: z.number().int(),
    email: z.string(),
    emailVerified: z.boolean(),
    name: z.string().nullish(),
    userRole: z.string(),
    onboardingStage: z.string().nullish(),
    imageUrl: z.string().nullish(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const ActorDisplayDto = z
  .object({
    identity: z.string(),
    user: UserDto.nullish(),
    keyName: z.string().nullish(),
  })
  .passthrough();
const AlertChannelDisplayConfig = z
  .object({
    recipients: z.array(z.string()).nullable(),
    region: z.string().nullable(),
    severityOverride: z.string().nullable(),
    mentionRoleId: z.string().nullable(),
    customHeaders: z.record(z.string().nullable()).nullable(),
    chatId: z.string().nullable(),
    priority: z.string().nullable(),
    channel: z.string().nullable(),
    routingKey: z.string().nullable(),
    deviceIden: z.string().nullable(),
    teamId: z.string().nullable(),
    visibility: z.string().nullable(),
    severity: z.string().nullable(),
    site: z.string().nullable(),
    projectKey: z.string().nullable(),
    phoneNumber: z.string().nullable(),
    verifiedPhoneNumberId: z.number().int().nullable(),
    phoneNumbers: z.array(z.string()).nullable(),
    voiceLanguage: z.string().nullable(),
    preferredLanguage: z.string().nullable(),
  })
  .partial()
  .passthrough();
const AlertChannelDto = z
  .object({
    id: z.string().uuid(),
    name: z.string(),
    channelType: z.string(),
    displayConfig: AlertChannelDisplayConfig.nullish(),
    enabled: z.boolean(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
    configHash: z.string().nullish(),
    managedBy: z.string().nullish(),
    lastDeliveryAt: z.string().datetime({ offset: true }).nullish(),
    lastDeliveryStatus: z.string().nullish(),
  })
  .passthrough();
const ApiKeyCreateResponse = z
  .object({
    id: z.number().int(),
    name: z.string().min(1),
    key: z.string().min(1),
    createdAt: z.string().datetime({ offset: true }),
    expiresAt: z.string().datetime({ offset: true }).nullish(),
    scopes: z.array(z.string()),
    tool: z.string().nullish(),
  })
  .passthrough();
const ApiKeyDto = z
  .object({
    id: z.number().int(),
    name: z.string().min(1),
    key: z.string().min(1),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
    lastUsedAt: z.string().datetime({ offset: true }).nullish(),
    revokedAt: z.string().datetime({ offset: true }).nullish(),
    expiresAt: z.string().datetime({ offset: true }).nullish(),
    scopes: z.array(z.string()),
    tool: z.string().nullish(),
  })
  .passthrough();
const ArtifactDownloadDto = z
  .object({ url: z.string(), expiresAt: z.string().datetime({ offset: true }) })
  .passthrough();
const TraceNearbyAction = z
  .object({
    actionIndex: z.number().int(),
    kind: z.string().min(1),
    title: z.string().min(1),
    durationMs: z.number().int().nullish(),
    isTeardown: z.boolean(),
  })
  .passthrough();
const TraceEntryPoint = z
  .object({
    id: z.string(),
    actionIndex: z.number().int(),
    label: z.string().min(1),
    note: z.string().min(1),
  })
  .passthrough();
const ArtifactTraceMeta = z
  .object({
    actionCount: z.number().int().nullable(),
    snapshotCount: z.number().int().nullable(),
    nearbyActions: z.array(TraceNearbyAction).nullable(),
    entryPoints: z.array(TraceEntryPoint).nullable(),
  })
  .partial()
  .passthrough();
const ArtifactViewport = z
  .object({
    width: z.number().int(),
    height: z.number().int(),
    dpr: z.number().int(),
  })
  .passthrough();
const AssertionResultDto = z
  .object({
    type: z.string(),
    passed: z.boolean(),
    severity: z.string(),
    message: z.string().nullish(),
    expected: z.string().nullish(),
    actual: z.string().nullish(),
  })
  .passthrough();
const AssertionTestResultDto = z
  .object({
    assertionType: z.string(),
    passed: z.boolean(),
    severity: z.string(),
    message: z.string(),
    expected: z.string().nullish(),
    actual: z.string().nullish(),
  })
  .passthrough();
const MemberRoleChangedMetadata = z
  .object({
    kind: z.literal("member_role_changed"),
    oldRole: z.string(),
    newRole: z.string(),
    source: z.string().nullish(),
  })
  .passthrough();
const EvidencePurgedMetadata = z
  .object({ kind: z.literal("evidence_purged"), reason: z.string().min(1) })
  .passthrough();
const MonitorOwnershipMetadata = z
  .object({
    kind: z.literal("monitor_ownership"),
    fromOwner: z.string().nullish(),
    toOwner: z.string().nullish(),
    reason: z.string().nullish(),
  })
  .passthrough();
const AuditMetadata = z.discriminatedUnion("kind", [
  MemberRoleChangedMetadata,
  EvidencePurgedMetadata,
  MonitorOwnershipMetadata,
]);
const MonitorFieldChange = z
  .object({
    field: z.string().min(1),
    from: z.string().nullish(),
    to: z.string().nullish(),
  })
  .passthrough();
const AuditEventDto = z
  .object({
    id: z.number().int(),
    actorId: z.number().int().nullish(),
    actorEmail: z.string().nullish(),
    action: z.string(),
    resourceType: z.string().nullish(),
    resourceId: z.string().nullish(),
    resourceName: z.string().nullish(),
    metadata: AuditMetadata.nullish(),
    createdAt: z.string().datetime({ offset: true }),
    changes: z.array(MonitorFieldChange).nullish(),
  })
  .passthrough();
const KeyInfo = z
  .object({
    id: z.number().int(),
    name: z.string(),
    createdAt: z.string().datetime({ offset: true }),
    expiresAt: z.string().datetime({ offset: true }).nullish(),
    lastUsedAt: z.string().datetime({ offset: true }).nullish(),
    scopes: z.array(z.string()),
    tool: z.string().nullish(),
  })
  .passthrough();
const OrgInfo = z.object({ id: z.number().int(), name: z.string() }).passthrough();
const EntitlementDto = z
  .object({
    key: z.string(),
    value: z.number().int(),
    defaultValue: z.number().int(),
    overridden: z.boolean(),
    afterTrialValue: z.number().int().nullish(),
  })
  .passthrough();
const PlanInfo = z
  .object({
    tier: z.string(),
    subscriptionStatus: z.string().nullish(),
    trialActive: z.boolean(),
    trialExpiresAt: z.string().datetime({ offset: true }).nullish(),
    entitlements: z.record(EntitlementDto),
    usage: z.record(z.number().int()),
  })
  .passthrough();
const RateLimitInfo = z
  .object({
    requestsPerMinute: z.number().int(),
    remaining: z.number().int(),
    windowMs: z.number().int(),
  })
  .passthrough();
const AuthMeResponse = z
  .object({
    key: KeyInfo,
    organization: OrgInfo,
    plan: PlanInfo,
    rateLimits: RateLimitInfo,
  })
  .passthrough();
const IncidentRef = z
  .object({ id: z.string().uuid(), title: z.string(), impact: z.string() })
  .passthrough();
const ComponentUptimeDayDto = z
  .object({
    date: z.string().datetime({ offset: true }),
    partialOutageSeconds: z.number().int(),
    majorOutageSeconds: z.number().int(),
    degradedSeconds: z.number().int(),
    uptimePercentage: z.number(),
    incidents: z.array(IncidentRef).nullish(),
  })
  .passthrough();
const BatchComponentUptimeDto = z
  .object({ components: z.record(z.array(ComponentUptimeDayDto)) })
  .passthrough();
const BindingVersionSnapshot = z
  .object({ keys: z.array(z.string()), attachedKeys: z.array(z.string()) })
  .passthrough();
const BrowserCapabilityEnvelope = z
  .object({
    iframes: z.boolean(),
    stripeElements: z.boolean(),
    popups: z.boolean(),
    downloads: z.boolean(),
    viewport: z.boolean(),
    geolocation: z.boolean(),
    clipboard: z.boolean(),
    upload: z.boolean(),
  })
  .passthrough();
const Bucket = z
  .object({
    start: z.string().datetime({ offset: true }),
    passed: z.number().int(),
    failed: z.number().int(),
    timedOut: z.number().int(),
    couldntRun: z.number().int(),
    passedOnRetry: z.number().int(),
    durationSamples: z.number().int(),
    p50Ms: z.number().nullish(),
    p95Ms: z.number().nullish(),
  })
  .passthrough();
const FailureDetail = z
  .object({
    monitorId: z.string().uuid(),
    reason: z.string(),
    code: z.string().nullish(),
  })
  .passthrough();
const BulkMonitorActionResult = z
  .object({
    succeeded: z.array(z.string().uuid()),
    failed: z.array(FailureDetail),
  })
  .passthrough();
const Finding = z
  .object({
    code: z.string(),
    file: z.string().nullish(),
    line: z.number().int().nullish(),
    message: z.string(),
  })
  .passthrough();
const BundleCheckResultDto = z.object({ findings: z.array(Finding) }).passthrough();
const BundleDto = z
  .object({
    digest: z.string().min(1),
    uploadDigest: z.string().min(1),
    files: z.array(z.string()),
    keys: z.array(z.string()),
    size: z.number().int(),
  })
  .passthrough();
const CategoryDto = z
  .object({ category: z.string(), serviceCount: z.number().int() })
  .passthrough();
const ChartBucketDto = z
  .object({
    bucket: z.string().datetime({ offset: true }),
    uptimePercent: z.number().nullish(),
    avgLatencyMs: z.number().nullish(),
    p95LatencyMs: z.number().nullish(),
    p99LatencyMs: z.number().nullish(),
  })
  .passthrough();
const TlsInfoDto = z
  .object({
    subjectCn: z.string().nullable(),
    subjectSan: z.array(z.string()).nullable(),
    issuerCn: z.string().nullable(),
    issuerOrg: z.string().nullable(),
    notBefore: z.string().nullable(),
    notAfter: z.string().nullable(),
    serialNumber: z.string().nullable(),
    tlsVersion: z.string().nullable(),
    cipherSuite: z.string().nullable(),
    chainValid: z.boolean().nullable(),
  })
  .partial()
  .passthrough();
const TimingPhasesDto = z
  .object({
    dns_ms: z.number().int().nullable(),
    tcp_ms: z.number().int().nullable(),
    tls_ms: z.number().int().nullable(),
    ttfb_ms: z.number().int().nullable(),
    download_ms: z.number().int().nullable(),
    total_ms: z.number().int().nullable(),
  })
  .partial()
  .passthrough();
const Http = z
  .object({
    check_type: z.literal("http"),
    timing: TimingPhasesDto.nullish(),
    bodyTruncated: z.boolean().nullish(),
  })
  .passthrough();
const Tcp = z
  .object({
    check_type: z.literal("tcp"),
    host: z.string(),
    port: z.number().int(),
    connected: z.boolean(),
  })
  .passthrough();
const Icmp = z
  .object({
    check_type: z.literal("icmp"),
    host: z.string(),
    packetsSent: z.number().int().nullish(),
    packetsReceived: z.number().int().nullish(),
    packetLoss: z.number().nullish(),
    avgRttMs: z.number().nullish(),
    minRttMs: z.number().nullish(),
    maxRttMs: z.number().nullish(),
    jitterMs: z.number().nullish(),
  })
  .passthrough();
const Dns = z
  .object({
    check_type: z.literal("dns"),
    hostname: z.string().nullish(),
    requestedTypes: z.array(z.string().nullable()).nullish(),
    usedResolver: z.string().nullish(),
    records: z
      .record(
        z
          .array(
            z.record(JsonValue.nullable()).nullable()
          )
          .nullable()
      )
      .nullish(),
    attempts: z
      .array(z.record(JsonValue.nullable()).nullable())
      .nullish(),
    failureKind: z.string().nullish(),
  })
  .passthrough();
const McpServer = z
  .object({
    check_type: z.literal("mcp_server"),
    url: z.string().nullish(),
    protocolVersion: z.string().nullish(),
    serverInfo: z.record(JsonValue.nullable()).nullish(),
    toolCount: z.number().int().nullish(),
    resourceCount: z.number().int().nullish(),
    promptCount: z.number().int().nullish(),
  })
  .passthrough();
const CodeCheckStep = z
  .object({
    name: z.string(),
    status: z.string(),
    durationMs: z.number().int().nullish(),
    error: z.string().nullish(),
  })
  .passthrough();
const Code = z
  .object({
    check_type: z.literal("code"),
    exitCode: z.number().int(),
    stdoutSnippet: z.string().nullish(),
    stderrSnippet: z.string().nullish(),
    steps: z.array(CodeCheckStep.nullable()).nullish(),
    failureKind: z.string().nullish(),
    timedOut: z.boolean().nullish(),
  })
  .passthrough();
const CheckTypeDetailsDto = z.discriminatedUnion("check_type", [
  Http,
  Tcp,
  Icmp,
  Dns,
  McpServer,
  Code,
]);
const CheckResultDetailsDto = z
  .object({
    statusCode: z.number().int().nullable(),
    responseHeaders: z
      .record(z.array(z.string().nullable()).nullable())
      .nullable(),
    responseBodySnapshot: z.string().nullable(),
    assertionResults: z.array(AssertionResultDto).nullable(),
    tlsInfo: TlsInfoDto.nullable(),
    redirectCount: z.number().int().nullable(),
    redirectTarget: z.string().nullable(),
    responseSizeBytes: z.number().int().nullable(),
    checkDetails: CheckTypeDetailsDto.nullable(),
  })
  .partial()
  .passthrough();
const CheckResultDto = z
  .object({
    id: z.string().uuid(),
    timestamp: z.string().datetime({ offset: true }),
    region: z.string(),
    responseTimeMs: z.number().int().nullish(),
    passed: z.boolean(),
    failureReason: z.string().nullish(),
    severityHint: z.string().nullish(),
    details: CheckResultDetailsDto.nullish(),
    checkId: z.string().uuid().nullish(),
  })
  .passthrough();
const RuleEvaluationDto = z
  .object({
    id: z.string().uuid(),
    occurredAt: z.string().datetime({ offset: true }),
    monitorId: z.string().uuid(),
    region: z.string().min(1),
    policySnapshotHashHex: z.string().min(1),
    ruleIndex: z.number().int(),
    ruleType: z.string().min(1),
    ruleScope: z.string().min(1),
    inputResultIds: z.array(z.string().uuid()).min(1),
    outputMatched: z.boolean(),
    evaluationDetails: z.record(JsonValue),
    engineVersion: z.string().min(1),
    checkId: z.string().uuid(),
    triggeringTransitionId: z.string().uuid().nullish(),
  })
  .passthrough();
const StateTransitionDetails = z.object({ source: z.string() }).passthrough();
const IncidentStateTransitionDto = z
  .object({
    id: z.string().uuid(),
    occurredAt: z.string().datetime({ offset: true }),
    monitorId: z.string().uuid(),
    incidentId: z.string().uuid().nullish(),
    fromStatus: z.string().min(1),
    toStatus: z.string().min(1),
    reason: z.string().min(1),
    triggeringEvaluationIds: z.array(z.string().uuid()),
    affectedRegions: z.array(z.string()),
    policySnapshotHashHex: z.string().min(1),
    engineVersion: z.string().min(1),
    checkId: z.string().uuid(),
    details: StateTransitionDetails,
  })
  .passthrough();
const PolicySnapshotDto = z
  .object({
    hashHex: z.string().min(1),
    policy: z.record(JsonValue),
    engineVersion: z.string().min(1),
    firstSeenAt: z.string().datetime({ offset: true }),
    lastSeenAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const CheckTraceDto = z
  .object({
    checkId: z.string().uuid(),
    evaluations: z.array(RuleEvaluationDto),
    transitions: z.array(IncidentStateTransitionDto),
    policySnapshot: PolicySnapshotDto.nullish(),
  })
  .passthrough();
const ComponentImpact = z
  .object({
    componentId: z.string().uuid(),
    componentName: z.string(),
    groupName: z.string().nullish(),
    uptimePercentage: z.number(),
    partialOutageSeconds: z.number().int(),
    majorOutageSeconds: z.number().int(),
  })
  .passthrough();
const ComponentSample = z
  .object({
    componentId: z.string().uuid(),
    componentName: z.string().nullish(),
    oldStatus: z.string().nullish(),
    newStatus: z.string(),
  })
  .passthrough();
const ComponentsSummaryDto = z
  .object({
    totalCount: z.number().int(),
    includedCount: z.number().int(),
    groupComponentCounts: z.record(z.number().int()),
  })
  .passthrough();
const ComponentStatusDto = z
  .object({ id: z.string(), name: z.string(), status: z.string() })
  .passthrough();
const ComponentTransitionEventDto = z
  .object({
    newStatus: z.string(),
    componentCount: z.number().int(),
    componentSample: z.array(ComponentSample),
  })
  .passthrough();
const ComponentUptimeSummaryDto = z
  .object({
    day: z.number().nullish(),
    week: z.number().nullish(),
    month: z.number().nullish(),
    source: z.string(),
  })
  .passthrough();
const CreateDraftRevisionResponse = z
  .object({ revision: RevisionDto, evicted: RevisionDto.nullish() })
  .passthrough();
const CreditTier = z
  .object({
    uptimeRange: z.string(),
    creditPercent: z.number().int().nullish(),
    formula: z.string().nullish(),
    notes: z.string().nullish(),
  })
  .passthrough();
const CreditPolicy = z
  .object({
    summary: z.string().nullable(),
    maxCreditPercent: z.number().int().nullable(),
    claimWindowDays: z.number().int().nullable(),
    creditApplicationDays: z.number().int().nullable(),
    tiers: z.array(CreditTier).nullable(),
  })
  .partial()
  .passthrough();
const CursorPageCheckResultDto = z
  .object({
    data: z.array(CheckResultDto),
    nextCursor: z.string().nullish(),
    hasMore: z.boolean(),
  })
  .passthrough();
const InboundOtpCode = z
  .object({ value: z.string().min(1), source: z.string() })
  .passthrough();
const InboundEmailLink = z
  .object({ href: z.string().min(1), text: z.string().nullish() })
  .passthrough();
const InboundEmailAttachment = z
  .object({
    id: z.string().uuid(),
    filename: z.string().min(1),
    contentType: z.string().min(1),
    sizeBytes: z.number().int(),
    objectKey: z.string().min(1),
  })
  .passthrough();
const EmailMessageDto = z
  .object({
    id: z.string().min(1),
    domainId: z.string().uuid(),
    inbox: z.string().nullish(),
    receivedAt: z.string().datetime({ offset: true }),
    sizeBytes: z.number().int(),
    from: z.string().nullish(),
    to: z.array(z.string()).nullish(),
    subject: z.string().nullish(),
    headers: z.record(z.array(z.string())),
    bodyPreview: z.string().nullish(),
    otp: z.array(InboundOtpCode).nullish(),
    links: z.array(InboundEmailLink).nullish(),
    attachments: z.array(InboundEmailAttachment).nullish(),
    text: z.string().nullish(),
    html: z.string().nullish(),
    bodyTruncated: z.boolean().nullish(),
    rawUrl: z.string().nullish(),
    sha256: z.string(),
  })
  .passthrough();
const CursorPageEmailMessageDto = z
  .object({
    data: z.array(EmailMessageDto),
    nextCursor: z.string().nullish(),
    hasMore: z.boolean(),
  })
  .passthrough();
const IncidentActivityPayloadDto = z
  .object({
    oldStatus: z.string().nullable(),
    newStatus: z.string().nullable(),
    body: z.string().nullable(),
    createdBy: z.string().nullable(),
    phase: z.string().nullable(),
    status: z.string().nullable(),
    policyId: z.string().nullable(),
    policyName: z.string().nullable(),
    currentStep: z.number().int().nullable(),
    dispatchId: z.string().nullable(),
    acknowledgedBy: z.string().nullable(),
    acknowledgedVia: z.string().nullable(),
    eventType: z.string().nullable(),
    stepNumber: z.number().int().nullable(),
    fireCount: z.number().int().nullable(),
    channelId: z.string().nullable(),
    channelName: z.string().nullable(),
    channelType: z.string().nullable(),
    errorMessage: z.string().nullable(),
    fromStatus: z.string().nullable(),
    toStatus: z.string().nullable(),
    reason: z.string().nullable(),
    affectedRegions: z.array(z.string()).nullable(),
    statusPageIncidentId: z.string().nullable(),
  })
  .partial()
  .passthrough();
const IncidentActivityEventDto = z
  .object({
    id: z.string().uuid(),
    at: z.string().datetime({ offset: true }),
    kind: z.string(),
    actor: z.string().nullish(),
    summary: z.string(),
    payload: IncidentActivityPayloadDto.nullish(),
  })
  .passthrough();
const CursorPageIncidentActivityEventDto = z
  .object({
    data: z.array(IncidentActivityEventDto),
    nextCursor: z.string().nullish(),
    hasMore: z.boolean(),
  })
  .passthrough();
const MonitorHistoryEntryDto = z
  .object({
    kind: z.string(),
    monitorId: z.string().uuid(),
    region: z.string().nullish(),
    reason: z.string(),
    from: z.string().datetime({ offset: true }),
    to: z.string().datetime({ offset: true }),
    count: z.number().int(),
    missingKeys: z.array(z.string()).nullish(),
    environment: z.string().nullish(),
  })
  .passthrough();
const CursorPageMonitorHistoryEntryDto = z
  .object({
    data: z.array(MonitorHistoryEntryDto),
    nextCursor: z.string().nullish(),
    hasMore: z.boolean(),
  })
  .passthrough();
const CursorPageNotificationDispatchDto = z
  .object({
    data: z.array(NotificationDispatchDto),
    nextCursor: z.string().nullish(),
    hasMore: z.boolean(),
  })
  .passthrough();
const CapturePolicyWireResponse = z
  .object({
    screenshots: z.string().nullable(),
    trace: z.string().nullable(),
    video: z.string().nullable(),
    network: z.string().nullable(),
  })
  .partial()
  .passthrough();
const RunEvidenceDto = z
  .object({ kind: z.string(), state: z.string() })
  .passthrough();
const RunTabCountsDto = z
  .object({
    steps: z.number().int(),
    assets: z.number().int(),
    diff: z.number().int(),
  })
  .passthrough();
const RunLiveDto = z
  .object({
    stepIndex: z.number().int().nullish(),
    stepTitle: z.string().nullish(),
    stepCount: z.number().int(),
    artifactsUploaded: z.number().int().nullish(),
    artifactsExpected: z.number().int().nullish(),
  })
  .passthrough();
const RunAttemptDto = z
  .object({
    attempt: z.number().int(),
    outcome: z.string().nullish(),
    startedAt: z.string().datetime({ offset: true }).nullish(),
    finishedAt: z.string().datetime({ offset: true }).nullish(),
  })
  .passthrough();
const RuntimeRegionAvailability = z
  .object({ region: z.string().min(1), available: z.boolean() })
  .passthrough();
const RuntimeProfileDto = z
  .object({
    id: z.string().min(1),
    nodeVersion: z.string().min(1),
    playwrightVersion: z.string().min(1),
    status: z.string(),
    eolAt: z.string().datetime({ offset: true }).nullish(),
    availableAt: z.string().datetime({ offset: true }).nullish(),
    deprecatedAt: z.string().datetime({ offset: true }).nullish(),
    packages: z.record(z.string().nullable()).nullish(),
    nodeBuiltins: z.array(z.string()).nullish(),
    reservedBindings: z.array(z.string()).nullish(),
    browser: BrowserCapabilityEnvelope.nullish(),
    platformDefault: z.boolean(),
    regions: z.array(RuntimeRegionAvailability),
  })
  .passthrough();
const HarnessReleaseDto = z
  .object({
    id: z.string().min(1),
    sourceSha: z.string().nullish(),
    provenance: z.string().min(1),
    protocolMajor: z.number().int(),
    compatibilityManifestSha256: z.string().nullish(),
    createdAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const RunExecutionDto = z
  .object({
    id: z.string(),
    runtime: RuntimeProfileDto,
    harness: HarnessReleaseDto,
    monitorType: z.string(),
    imageDigest: z.string().min(1),
    customerManifestSha256: z.string().nullish(),
    buildManifestSha256: z.string().nullish(),
    requiredCapabilities: z.array(z.string()),
    createdAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const RunExecutionAttemptDto = z
  .object({
    runGeneration: z.number().int(),
    supervisor: HarnessReleaseDto,
    protocolMajor: z.number().int(),
    capabilities: z.array(z.string()),
    recordedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const RunSessionContextWireResponse = z
  .object({
    id: z.string().min(0).max(255),
    label: z.string().min(0).max(255).nullish(),
    commit: z.string().min(0).max(64).nullish(),
    branch: z.string().min(0).max(255).nullish(),
    url: z
      .string()
      .min(0)
      .max(2048)
      .regex(/^[hH][tT][tT][pP][sS]?:\/\/\S+$/)
      .nullish(),
  })
  .passthrough();
const RunFailureDto = z
  .object({
    kind: z.string(),
    step: z.string().nullish(),
    message: z.string().nullish(),
    file: z.string().nullish(),
    line: z.number().int().nullish(),
    index: z.number().int().nullish(),
  })
  .passthrough();
const RunDto = z
  .object({
    id: z.string().uuid(),
    organizationId: z.number().int(),
    monitorId: z.string().uuid().nullish(),
    monitorName: z.string().nullish(),
    monitorType: z.string().nullish(),
    host: z.string().nullish(),
    environmentId: z.string().uuid().nullish(),
    environmentName: z.string().nullish(),
    revisionId: z.string().uuid(),
    revision: RevisionDto.nullish(),
    region: z.string().min(1),
    source: z.string(),
    countsTowardHealth: z.boolean(),
    enqueuedAt: z.string().datetime({ offset: true }),
    startDeadlineAt: z.string().datetime({ offset: true }).nullish(),
    evaluationCycleId: z.string().uuid().nullish(),
    retryOfRunId: z.string().uuid().nullish(),
    retriedFromRunId: z.string().uuid().nullish(),
    phase: z.string(),
    cancelRequested: z.boolean(),
    outcome: z.string().nullish(),
    flaky: z.boolean(),
    headline: z.string().nullish(),
    executionLine: z.string().nullish(),
    metaLine: z.string().nullish(),
    bundleDigest: z.string().min(1),
    startedAt: z.string().datetime({ offset: true }).nullish(),
    finishedAt: z.string().datetime({ offset: true }).nullish(),
    updatedAt: z.string().datetime({ offset: true }).nullish(),
    lastHeartbeatAt: z.string().datetime({ offset: true }).nullish(),
    cancelledBy: z.string().nullish(),
    artifactsExpiredAt: z.string().datetime({ offset: true }).nullish(),
    pinnedAt: z.string().datetime({ offset: true }).nullish(),
    purgedAt: z.string().datetime({ offset: true }).nullish(),
    capturePolicySnapshot: CapturePolicyWireResponse,
    bindingVersionSnapshot: BindingVersionSnapshot,
    durationMs: z.number().int().nullish(),
    queueWaitMs: z.number().int().nullish(),
    queuePosition: z.number().int().nullish(),
    delayed: z.boolean().nullish(),
    evidenceIncomplete: z.boolean(),
    heartbeatAgeMs: z.number().int().nullish(),
    stream: z.boolean(),
    evidence: z.array(RunEvidenceDto),
    tabCounts: RunTabCountsDto,
    live: RunLiveDto.nullish(),
    attempt: z.number().int(),
    attemptOf: z.number().int(),
    attempts: z.array(RunAttemptDto),
    incidentId: z.string().uuid().nullish(),
    execution: RunExecutionDto.nullish(),
    executionAttempts: z.array(RunExecutionAttemptDto),
    url: z.string().nullish(),
    triggerId: z.string().uuid().nullish(),
    session: RunSessionContextWireResponse.nullish(),
    runtimeId: z.string().nullish(),
    cause: z.string().nullish(),
    billable: z.boolean(),
    failure: RunFailureDto.nullish(),
    artifactsExpireAt: z.string().datetime({ offset: true }).nullish(),
  })
  .passthrough();
const CursorPageRunDto = z
  .object({
    data: z.array(RunDto),
    nextCursor: z.string().nullish(),
    hasMore: z.boolean(),
  })
  .passthrough();
const DnsMonitorConfigWireResponse = z
  .object({
    hostname: z.string().min(1),
    recordTypes: z.array(z.string().nullable()).nullish(),
    nameservers: z.array(z.string().nullable()).nullish(),
    timeoutMs: z.number().int().nullish(),
    totalTimeoutMs: z.number().int().nullish(),
  })
  .passthrough();
const HeartbeatMonitorConfigWireResponse = z
  .object({
    expectedInterval: z.number().int().gte(1).lte(86400),
    gracePeriod: z.number().int().gte(1),
  })
  .passthrough();
const HttpMonitorConfigWireResponse = z
  .object({
    url: z.string().min(1),
    method: z.string(),
    customHeaders: z.record(z.string().nullable()).nullish(),
    requestBody: z.string().nullish(),
    contentType: z.string().nullish(),
    verifyTls: z.boolean().nullish(),
  })
  .passthrough();
const IcmpMonitorConfigWireResponse = z
  .object({
    host: z.string().min(1),
    packetCount: z.number().int().gte(1).lte(20).nullish(),
    timeoutMs: z.number().int().nullish(),
  })
  .passthrough();
const McpServerMonitorConfigWireResponse = z
  .object({
    command: z.string().min(1),
    args: z.array(z.string().nullable()).nullish(),
    env: z.record(z.string().nullable()).nullish(),
  })
  .passthrough();
const ScriptMonitorConfigWireResponse = z
  .object({
    timeoutSeconds: z.number().int().gte(5).lte(240).nullable(),
    runtimeId: z
      .string()
      .min(0)
      .max(32)
      .regex(/^$|^[A-Za-z0-9._-]+$/)
      .nullable(),
  })
  .partial()
  .passthrough();
const TcpMonitorConfigWireResponse = z
  .object({
    host: z.string().min(1),
    port: z.number().int().gte(1).lte(65535),
    timeoutMs: z.number().int().nullish(),
  })
  .passthrough();
const BodyContainsAssertionWireResponse = z
  .object({ type: z.literal("body_contains"), substring: z.string().min(1) })
  .passthrough();
const DnsExpectedCnameAssertionWireResponse = z
  .object({ type: z.literal("dns_expected_cname"), value: z.string().min(1) })
  .passthrough();
const DnsExpectedIpsAssertionWireResponse = z
  .object({
    type: z.literal("dns_expected_ips"),
    ips: z.array(z.string()).min(1),
  })
  .passthrough();
const DnsMaxAnswersAssertionWireResponse = z
  .object({
    type: z.literal("dns_max_answers"),
    recordType: z.string().min(1),
    max: z.number().int(),
  })
  .passthrough();
const DnsMinAnswersAssertionWireResponse = z
  .object({
    type: z.literal("dns_min_answers"),
    recordType: z.string().min(1),
    min: z.number().int(),
  })
  .passthrough();
const DnsRecordContainsAssertionWireResponse = z
  .object({
    type: z.literal("dns_record_contains"),
    recordType: z.string().min(1),
    substring: z.string().min(1),
  })
  .passthrough();
const DnsRecordEqualsAssertionWireResponse = z
  .object({
    type: z.literal("dns_record_equals"),
    recordType: z.string().min(1),
    value: z.string().min(1),
  })
  .passthrough();
const DnsResolvesAssertionWireResponse = z
  .object({ type: z.literal("dns_resolves") })
  .passthrough();
const DnsResponseTimeAssertionWireResponse = z
  .object({ type: z.literal("dns_response_time"), maxMs: z.number().int() })
  .passthrough();
const DnsResponseTimeWarnAssertionWireResponse = z
  .object({
    type: z.literal("dns_response_time_warn"),
    warnMs: z.number().int(),
  })
  .passthrough();
const DnsTtlHighAssertionWireResponse = z
  .object({ type: z.literal("dns_ttl_high"), maxTtl: z.number().int() })
  .passthrough();
const DnsTtlLowAssertionWireResponse = z
  .object({ type: z.literal("dns_ttl_low"), minTtl: z.number().int() })
  .passthrough();
const DnsTxtContainsAssertionWireResponse = z
  .object({ type: z.literal("dns_txt_contains"), substring: z.string().min(1) })
  .passthrough();
const HeaderValueAssertionWireResponse = z
  .object({
    type: z.literal("header_value"),
    headerName: z.string().min(1),
    expected: z.string().min(1),
    operator: z.string(),
  })
  .passthrough();
const HeartbeatIntervalDriftAssertionWireResponse = z
  .object({
    type: z.literal("heartbeat_interval_drift"),
    maxDeviationPercent: z.number().int().gte(1).lte(100),
  })
  .passthrough();
const HeartbeatMaxIntervalAssertionWireResponse = z
  .object({
    type: z.literal("heartbeat_max_interval"),
    maxSeconds: z.number().int().gte(1),
  })
  .passthrough();
const HeartbeatPayloadContainsAssertionWireResponse = z
  .object({
    type: z.literal("heartbeat_payload_contains"),
    path: z.string().min(1),
    value: z.string(),
  })
  .passthrough();
const HeartbeatReceivedAssertionWireResponse = z
  .object({ type: z.literal("heartbeat_received") })
  .passthrough();
const IcmpPacketLossAssertionWireResponse = z
  .object({
    type: z.literal("icmp_packet_loss"),
    maxPercent: z.number().gte(0).lte(100),
  })
  .passthrough();
const IcmpReachableAssertionWireResponse = z
  .object({ type: z.literal("icmp_reachable") })
  .passthrough();
const IcmpResponseTimeAssertionWireResponse = z
  .object({ type: z.literal("icmp_response_time"), maxMs: z.number().int() })
  .passthrough();
const IcmpResponseTimeWarnAssertionWireResponse = z
  .object({
    type: z.literal("icmp_response_time_warn"),
    warnMs: z.number().int(),
  })
  .passthrough();
const JsonPathAssertionWireResponse = z
  .object({
    type: z.literal("json_path"),
    path: z.string().min(1),
    expected: z.string().min(1),
    operator: z.string(),
  })
  .passthrough();
const McpConnectsAssertionWireResponse = z
  .object({ type: z.literal("mcp_connects") })
  .passthrough();
const McpHasCapabilityAssertionWireResponse = z
  .object({
    type: z.literal("mcp_has_capability"),
    capability: z.string().min(1),
  })
  .passthrough();
const McpMinToolsAssertionWireResponse = z
  .object({ type: z.literal("mcp_min_tools"), min: z.number().int() })
  .passthrough();
const McpProtocolVersionAssertionWireResponse = z
  .object({
    type: z.literal("mcp_protocol_version"),
    version: z.string().min(1),
  })
  .passthrough();
const McpResponseTimeAssertionWireResponse = z
  .object({ type: z.literal("mcp_response_time"), maxMs: z.number().int() })
  .passthrough();
const McpResponseTimeWarnAssertionWireResponse = z
  .object({
    type: z.literal("mcp_response_time_warn"),
    warnMs: z.number().int(),
  })
  .passthrough();
const McpToolAvailableAssertionWireResponse = z
  .object({
    type: z.literal("mcp_tool_available"),
    toolName: z.string().min(1),
  })
  .passthrough();
const McpToolCountChangedAssertionWireResponse = z
  .object({
    type: z.literal("mcp_tool_count_changed"),
    expectedCount: z.number().int(),
  })
  .passthrough();
const RedirectCountAssertionWireResponse = z
  .object({ type: z.literal("redirect_count"), maxCount: z.number().int() })
  .passthrough();
const RedirectTargetAssertionWireResponse = z
  .object({
    type: z.literal("redirect_target"),
    expected: z.string().min(1),
    operator: z.string(),
  })
  .passthrough();
const RegexBodyAssertionWireResponse = z
  .object({ type: z.literal("regex_body"), pattern: z.string().min(1) })
  .passthrough();
const ResponseSizeAssertionWireResponse = z
  .object({ type: z.literal("response_size"), maxBytes: z.number().int() })
  .passthrough();
const ResponseTimeAssertionWireResponse = z
  .object({ type: z.literal("response_time"), thresholdMs: z.number().int() })
  .passthrough();
const ResponseTimeWarnAssertionWireResponse = z
  .object({ type: z.literal("response_time_warn"), warnMs: z.number().int() })
  .passthrough();
const SslExpiryAssertionWireResponse = z
  .object({ type: z.literal("ssl_expiry"), minDaysRemaining: z.number().int() })
  .passthrough();
const StatusCodeAssertionWireResponse = z
  .object({
    type: z.literal("status_code"),
    expected: z.string().min(1),
    operator: z.string(),
  })
  .passthrough();
const TcpConnectsAssertionWireResponse = z
  .object({ type: z.literal("tcp_connects") })
  .passthrough();
const TcpResponseTimeAssertionWireResponse = z
  .object({ type: z.literal("tcp_response_time"), maxMs: z.number().int() })
  .passthrough();
const TcpResponseTimeWarnAssertionWireResponse = z
  .object({
    type: z.literal("tcp_response_time_warn"),
    warnMs: z.number().int(),
  })
  .passthrough();
const MonitorAssertionDto = z
  .object({
    id: z.string().uuid(),
    monitorId: z.string().uuid(),
    assertionType: z.string(),
    config: z.union([
      BodyContainsAssertionWireResponse,
      DnsExpectedCnameAssertionWireResponse,
      DnsExpectedIpsAssertionWireResponse,
      DnsMaxAnswersAssertionWireResponse,
      DnsMinAnswersAssertionWireResponse,
      DnsRecordContainsAssertionWireResponse,
      DnsRecordEqualsAssertionWireResponse,
      DnsResolvesAssertionWireResponse,
      DnsResponseTimeAssertionWireResponse,
      DnsResponseTimeWarnAssertionWireResponse,
      DnsTtlHighAssertionWireResponse,
      DnsTtlLowAssertionWireResponse,
      DnsTxtContainsAssertionWireResponse,
      HeaderValueAssertionWireResponse,
      HeartbeatIntervalDriftAssertionWireResponse,
      HeartbeatMaxIntervalAssertionWireResponse,
      HeartbeatPayloadContainsAssertionWireResponse,
      HeartbeatReceivedAssertionWireResponse,
      IcmpPacketLossAssertionWireResponse,
      IcmpReachableAssertionWireResponse,
      IcmpResponseTimeAssertionWireResponse,
      IcmpResponseTimeWarnAssertionWireResponse,
      JsonPathAssertionWireResponse,
      McpConnectsAssertionWireResponse,
      McpHasCapabilityAssertionWireResponse,
      McpMinToolsAssertionWireResponse,
      McpProtocolVersionAssertionWireResponse,
      McpResponseTimeAssertionWireResponse,
      McpResponseTimeWarnAssertionWireResponse,
      McpToolAvailableAssertionWireResponse,
      McpToolCountChangedAssertionWireResponse,
      RedirectCountAssertionWireResponse,
      RedirectTargetAssertionWireResponse,
      RegexBodyAssertionWireResponse,
      ResponseSizeAssertionWireResponse,
      ResponseTimeAssertionWireResponse,
      ResponseTimeWarnAssertionWireResponse,
      SslExpiryAssertionWireResponse,
      StatusCodeAssertionWireResponse,
      TcpConnectsAssertionWireResponse,
      TcpResponseTimeAssertionWireResponse,
      TcpResponseTimeWarnAssertionWireResponse,
    ]),
    severity: z.string(),
  })
  .passthrough();
const TagDto = z
  .object({
    id: z.string().uuid(),
    organizationId: z.number().int(),
    name: z.string().min(1),
    color: z.string().min(1),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const Summary = z
  .object({
    id: z.string().uuid(),
    name: z.string().min(1),
    slug: z.string().min(1),
  })
  .passthrough();
const BearerAuthConfigWireResponse = z
  .object({
    type: z.literal("bearer"),
    vaultSecretId: z.string().uuid().nullish(),
  })
  .passthrough();
const BasicAuthConfigWireResponse = z
  .object({
    type: z.literal("basic"),
    vaultSecretId: z.string().uuid().nullish(),
  })
  .passthrough();
const HeaderAuthConfigWireResponse = z
  .object({
    type: z.literal("header"),
    headerName: z
      .string()
      .min(1)
      .regex(/^[A-Za-z0-9\-_]+$/),
    vaultSecretId: z.string().uuid().nullish(),
  })
  .passthrough();
const ApiKeyAuthConfigWireResponse = z
  .object({
    type: z.literal("api_key"),
    headerName: z
      .string()
      .min(1)
      .regex(/^[A-Za-z0-9\-_]+$/),
    vaultSecretId: z.string().uuid().nullish(),
  })
  .passthrough();
const MonitorAuthConfigWireResponse = z.discriminatedUnion("type", [
  BearerAuthConfigWireResponse,
  BasicAuthConfigWireResponse,
  HeaderAuthConfigWireResponse,
  ApiKeyAuthConfigWireResponse,
]);
const TriggerRuleWireResponse = z
  .object({
    type: z.string(),
    count: z.number().int().nullish(),
    windowMinutes: z.number().int().nullish(),
    scope: z.string().nullable(),
    thresholdMs: z.number().int().nullish(),
    severity: z.string(),
    aggregationType: z.string().nullish(),
  })
  .passthrough();
const ConfirmationPolicyWireResponse = z
  .object({
    type: z.literal("multi_region"),
    minRegionsFailing: z.number().int(),
    maxWaitSeconds: z.number().int(),
  })
  .passthrough();
const RecoveryPolicyWireResponse = z
  .object({
    consecutiveSuccesses: z.number().int(),
    minRegionsPassing: z.number().int(),
    cooldownMinutes: z.number().int(),
  })
  .passthrough();
const IncidentPolicyDto = z
  .object({
    id: z.string().uuid(),
    monitorId: z.string().uuid(),
    triggerRules: z.array(TriggerRuleWireResponse),
    confirmation: ConfirmationPolicyWireResponse,
    recovery: RecoveryPolicyWireResponse,
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
    monitorRegionCount: z.number().int().nullish(),
    checkFrequencySeconds: z.number().int().nullish(),
  })
  .passthrough();
const StatusPageBoundComponentDto = z
  .object({
    componentId: z.string().uuid(),
    componentName: z.string().min(1),
    statusPageId: z.string().uuid(),
    statusPageName: z.string().min(1),
  })
  .passthrough();
const MonitorCappedDto = z
  .object({
    resumesAt: z.string().datetime({ offset: true }).nullable(),
    kind: z.string().nullable(),
  })
  .partial()
  .passthrough();
const MonitorOwnerDto = z
  .object({
    type: z.string(),
    project: z.string().nullish(),
    address: z.string().nullish(),
    label: z.string().nullish(),
    labeledAt: z.string().datetime({ offset: true }).nullish(),
  })
  .passthrough();
const MonitorRegionHealthDto = z
  .object({ region: z.string().min(1), verdict: z.string() })
  .passthrough();
const MonitorUsageProjectionDto = z
  .object({
    meter: z.string().nullish(),
    projectedMonthlyRuns: z.number().int(),
    includedRunsLeft: z.number().int().nullish(),
    reserveRuns: z.number().int(),
    scheduledUsageEatsReserve: z.boolean(),
    wouldHitHardStop: z.boolean(),
    wouldHitSpendCap: z.boolean(),
    projectedOverageRuns: z.number().int(),
    projectedOverageCents: z.number().int().nullish(),
  })
  .passthrough();
const IncidentFailingMemberSnapshotDto = z
  .object({
    memberType: z.string(),
    monitorId: z.string().uuid().nullish(),
    serviceId: z.string().uuid().nullish(),
    name: z.string().min(1),
    membershipId: z.string().uuid().nullish(),
  })
  .passthrough();
const IncidentDto = z
  .object({
    id: z.string().uuid(),
    monitorId: z.string().uuid().nullish(),
    organizationId: z.number().int(),
    source: z.string(),
    status: z.string(),
    severity: z.string(),
    title: z.string().nullish(),
    triggeredByRule: z.string().nullish(),
    affectedRegions: z.array(z.string()),
    reopenCount: z.number().int(),
    createdByUserId: z.number().int().nullish(),
    statusPageVisible: z.boolean(),
    suppressDispatch: z.boolean(),
    serviceIncidentId: z.string().uuid().nullish(),
    serviceId: z.string().uuid().nullish(),
    externalRef: z.string().nullish(),
    affectedComponents: z.array(z.string()).nullish(),
    shortlink: z.string().nullish(),
    resolutionReason: z.string().nullish(),
    resolutionNote: z.string().nullish(),
    startedAt: z.string().datetime({ offset: true }).nullish(),
    confirmedAt: z.string().datetime({ offset: true }).nullish(),
    resolvedAt: z.string().datetime({ offset: true }).nullish(),
    cooldownUntil: z.string().datetime({ offset: true }).nullish(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
    monitorName: z.string().nullish(),
    serviceName: z.string().nullish(),
    serviceSlug: z.string().nullish(),
    monitorType: z.string().nullish(),
    resourceGroupId: z.string().uuid().nullish(),
    resourceGroupName: z.string().nullish(),
    triggeringCheckId: z.string().uuid().nullish(),
    triggeringRunId: z.string().uuid().nullish(),
    triggeredByRuleSnapshotHashHex: z.string().nullish(),
    triggeredByRuleIndex: z.number().int().nullish(),
    engineVersion: z.string().nullish(),
    displayKey: z.string().nullish(),
    alertCollapsedByResourceGroupIds: z.array(z.string().uuid()).nullish(),
    peakFailingMemberCount: z.number().int().nullish(),
    failingMembersAtPeak: z.array(IncidentFailingMemberSnapshotDto).nullish(),
  })
  .passthrough();
const Flakiness = z
  .object({
    from: z.string().datetime({ offset: true }),
    to: z.string().datetime({ offset: true }),
    cycleCount: z.number().int(),
    flakyCycleCount: z.number().int(),
  })
  .passthrough();
const StatusPageBrandingWireResponse = z
  .object({
    logoUrl: z
      .string()
      .min(0)
      .max(2048)
      .regex(/^https:\/\/.*/)
      .nullable(),
    faviconUrl: z
      .string()
      .min(0)
      .max(2048)
      .regex(/^https?:\/\/.*/)
      .nullable(),
    brandColor: z
      .string()
      .min(0)
      .max(30)
      .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/)
      .nullable(),
    pageBackground: z
      .string()
      .min(0)
      .max(30)
      .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/)
      .nullable(),
    cardBackground: z
      .string()
      .min(0)
      .max(30)
      .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/)
      .nullable(),
    textColor: z
      .string()
      .min(0)
      .max(30)
      .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/)
      .nullable(),
    borderColor: z
      .string()
      .min(0)
      .max(30)
      .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/)
      .nullable(),
    headerStyle: z.string().min(0).max(50).nullable(),
    theme: z.string().min(0).max(50).nullable(),
    reportUrl: z
      .string()
      .min(0)
      .max(2048)
      .regex(/^https?:\/\/.*/)
      .nullable(),
    hidePoweredBy: z.boolean().default(false),
    showSubscribeButton: z.boolean().default(true),
    noIndex: z.boolean().default(false),
    timeZone: z.string().min(0).max(64).nullable(),
    customCss: z.string().min(0).max(50000).nullable(),
    customHeadHtml: z.string().min(0).max(50000).nullable(),
  })
  .partial()
  .passthrough();
const StatusPageOpenIncidentSummaryDto = z
  .object({
    id: z.string().uuid().nullish(),
    title: z.string().min(1),
    status: z.string(),
    startedAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const StatusPageEmailSenderDto = z
  .object({
    senderDomainId: z.string().uuid().nullable(),
    fromLocalPart: z.string().nullable(),
    fromName: z.string().nullable(),
    replyTo: z.string().nullable(),
  })
  .partial()
  .passthrough();
const StatusPageDto = z
  .object({
    id: z.string().uuid(),
    organizationId: z.number().int(),
    workspaceId: z.number().int(),
    name: z.string().min(1),
    slug: z.string().min(1),
    description: z.string().nullish(),
    branding: StatusPageBrandingWireResponse,
    visibility: z.string(),
    enabled: z.boolean(),
    emailSignIn: z.string().nullish(),
    ssoRoutingMode: z.string().nullish(),
    incidentMode: z.string(),
    componentCount: z.number().int().nullish(),
    subscriberCount: z.number().int().nullish(),
    overallStatus: z.string().nullish(),
    notMonitored: z.boolean().nullish(),
    openIncident: StatusPageOpenIncidentSummaryDto.nullish(),
    managedBy: z.string().nullish(),
    subscriberChannels: z.array(z.string()),
    unresolvedReminderMinutes: z.number().int().nullish(),
    emailSender: StatusPageEmailSenderDto,
    searchIndexingAllowed: z.boolean().nullish(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const StatusPageBindingSnapshot = z
  .object({
    name: z.string().min(1),
    description: z.string().nullish(),
    groupId: z.string().uuid().nullish(),
    showUptime: z.boolean(),
    displayOrder: z.number().int(),
    excludeFromOverall: z.boolean(),
    startDate: z.string().nullish(),
  })
  .passthrough();
const RestorableBinding = z
  .object({ statusPage: StatusPageDto, component: StatusPageBindingSnapshot })
  .passthrough();
const MonitorTriageDto = z
  .object({
    lastCheckAt: z.string().datetime({ offset: true }).nullish(),
    latestRun: RunDto.nullish(),
    latestHealthRun: RunDto.nullish(),
    incident: IncidentDto.nullish(),
    pausedBy: UserDto.nullish(),
    flakiness: Flakiness.nullish(),
    restoreBlockers: z.array(z.string()),
    deletedBindings: z.array(RestorableBinding),
  })
  .passthrough();
const MonitorDto = z
  .object({
    id: z.string().uuid(),
    organizationId: z.number().int(),
    name: z.string().min(1),
    type: z.string(),
    config: z.union([
      DnsMonitorConfigWireResponse,
      HeartbeatMonitorConfigWireResponse,
      HttpMonitorConfigWireResponse,
      IcmpMonitorConfigWireResponse,
      McpServerMonitorConfigWireResponse,
      ScriptMonitorConfigWireResponse,
      TcpMonitorConfigWireResponse,
    ]),
    frequencySeconds: z.number().int(),
    enabled: z.boolean(),
    regions: z.array(z.string()),
    managedBy: z.string(),
    ownerEnforced: z.boolean(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
    assertions: z.array(MonitorAssertionDto).nullish(),
    tags: z.array(TagDto).nullish(),
    pingUrl: z.string().nullish(),
    environment: Summary.nullish(),
    auth: MonitorAuthConfigWireResponse.nullish(),
    incidentPolicy: IncidentPolicyDto.nullish(),
    alertChannelIds: z.array(z.string().uuid()).nullish(),
    boundStatusPageComponents: z.array(StatusPageBoundComponentDto).nullish(),
    currentStatus: z.string().nullish(),
    displayHealth: z.string().nullish(),
    bindingReadiness: z.string().nullish(),
    needsAttention: z.boolean().nullish(),
    openIncident: z.string().uuid().nullish(),
    lastRunAt: z.string().datetime({ offset: true }).nullish(),
    lastRunId: z.string().uuid().nullish(),
    resumesAt: z.string().datetime({ offset: true }).nullish(),
    capped: MonitorCappedDto.nullish(),
    missingKeys: z.array(z.string()).nullish(),
    blockedKeys: z.array(z.string()).nullish(),
    owner: MonitorOwnerDto.nullish(),
    flakyRate: z.number().nullish(),
    flakySince: z.string().datetime({ offset: true }).nullish(),
    flakySeverity: z.string().nullish(),
    lastCheckOutcome: z.string().nullish(),
    lastCheckRegion: z.string().nullish(),
    lastCheckAt: z.string().datetime({ offset: true }).nullish(),
    lastCheckResponseTimeMs: z.number().int().nullish(),
    lastFailureSummary: z.string().nullish(),
    lastStateChangeAt: z.string().datetime({ offset: true }).nullish(),
    regionHealth: z.array(MonitorRegionHealthDto).nullish(),
    definitionId: z.string().uuid().nullish(),
    capturePolicy: CapturePolicyWireResponse.nullish(),
    secretKeys: z.array(z.string()).nullish(),
    fastRetryMaxAttempts: z.number().int().nullish(),
    runParallel: z.boolean().nullish(),
    muted: z.boolean(),
    mutedUntil: z.string().datetime({ offset: true }).nullish(),
    muteReason: z.string().nullish(),
    pausedAt: z.string().datetime({ offset: true }).nullish(),
    pauseReason: z.string().nullish(),
    pauseExpiresAt: z.string().datetime({ offset: true }).nullish(),
    quarantineOwnerId: z.string().nullish(),
    quarantineUntil: z.string().datetime({ offset: true }).nullish(),
    quarantineReason: z.string().nullish(),
    usageProjection: MonitorUsageProjectionDto.nullish(),
    liveRevisionId: z.string().uuid().nullish(),
    liveRevisionDigest: z.string().nullish(),
    triage: MonitorTriageDto.nullish(),
    deletedAt: z.string().datetime({ offset: true }).nullish(),
    deletedBy: UserDto.nullish(),
    createdVia: z.string().nullish(),
  })
  .passthrough();
const RunRevisionMarkerDto = z
  .object({
    monitor: MonitorDto,
    revision: RevisionDto,
    activatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const CursorPageRunRevisionMarkerDto = z
  .object({
    data: z.array(RunRevisionMarkerDto),
    nextCursor: z.string().nullish(),
    hasMore: z.boolean(),
  })
  .passthrough();
const RunSkippedEntryDto = z
  .object({
    id: z.string().uuid().nullish(),
    kind: z.string(),
    monitor: MonitorDto.nullish(),
    reason: z.string(),
    region: z.string().nullish(),
    from: z.string().datetime({ offset: true }),
    to: z.string().datetime({ offset: true }),
    count: z.number().int().nullish(),
    missingKeys: z.array(z.string()),
    environment: z.string().nullish(),
  })
  .passthrough();
const CursorPageRunSkippedEntryDto = z
  .object({
    data: z.array(RunSkippedEntryDto),
    nextCursor: z.string().nullish(),
    hasMore: z.boolean(),
  })
  .passthrough();
const ServiceCatalogDto = z
  .object({
    id: z.string().uuid(),
    slug: z.string(),
    name: z.string(),
    category: z.string().nullish(),
    officialStatusUrl: z.string().nullish(),
    developerContext: z.string().nullish(),
    logoUrl: z.string().nullish(),
    adapterType: z.string(),
    pollingIntervalSeconds: z.number().int(),
    lifecycleStatus: z.string(),
    enabled: z.boolean(),
    published: z.boolean(),
    slaPublished: z.boolean(),
    overallStatus: z.string().nullish(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
    componentCount: z.number().int(),
    activeIncidentCount: z.number().int(),
    dataCompleteness: z.string(),
    uptime30d: z.number().nullish(),
  })
  .passthrough();
const CursorPageServiceCatalogDto = z
  .object({
    data: z.array(ServiceCatalogDto),
    nextCursor: z.string().nullish(),
    hasMore: z.boolean(),
  })
  .passthrough();
const ServicePollResultDto = z
  .object({
    serviceId: z.string().uuid(),
    timestamp: z.string().datetime({ offset: true }),
    overallStatus: z.string().nullish(),
    responseTimeMs: z.number().int().nullish(),
    httpStatusCode: z.number().int().nullish(),
    passed: z.boolean(),
    failureReason: z.string().nullish(),
    componentCount: z.number().int(),
    degradedCount: z.number().int(),
  })
  .passthrough();
const CursorPageServicePollResultDto = z
  .object({
    data: z.array(ServicePollResultDto),
    nextCursor: z.string().nullish(),
    hasMore: z.boolean(),
  })
  .passthrough();
const IncidentEventDto = z
  .object({
    incidentId: z.string().uuid(),
    externalId: z.string().nullish(),
    title: z.string(),
    impact: z.string().nullish(),
    status: z.string().nullish(),
    body: z.string().nullish(),
    shortlink: z.string().nullish(),
    startedAt: z.string().datetime({ offset: true }).nullish(),
    resolvedAt: z.string().datetime({ offset: true }).nullish(),
    detectedAt: z.string().datetime({ offset: true }).nullish(),
    vendorCreatedAt: z.string().datetime({ offset: true }).nullish(),
    durationSeconds: z.number().int().nullish(),
    affectedComponentIds: z.array(z.string().uuid()).nullish(),
  })
  .passthrough();
const MaintenanceEventDto = z
  .object({
    maintenanceId: z.string().uuid(),
    externalId: z.string(),
    title: z.string(),
    status: z.string(),
    impact: z.string().nullish(),
    shortlink: z.string().nullish(),
    scheduledFor: z.string().datetime({ offset: true }).nullish(),
    scheduledUntil: z.string().datetime({ offset: true }).nullish(),
    startedAt: z.string().datetime({ offset: true }).nullish(),
    completedAt: z.string().datetime({ offset: true }).nullish(),
    affectedComponentIds: z.array(z.string().uuid()).nullish(),
  })
  .passthrough();
const OrgIncidentAnnotationDto = z
  .object({
    incidentId: z.string().uuid(),
    displayKey: z.string().nullish(),
    status: z.string(),
    severity: z.string(),
    alerted: z.boolean(),
    startedAt: z.string().datetime({ offset: true }).nullish(),
  })
  .passthrough();
const StatusEventDto = z
  .object({
    id: z.string().uuid(),
    type: z.string(),
    at: z.string().datetime({ offset: true }),
    incident: IncidentEventDto.nullish(),
    maintenance: MaintenanceEventDto.nullish(),
    component: ComponentTransitionEventDto.nullish(),
    orgAnnotation: OrgIncidentAnnotationDto.nullish(),
  })
  .passthrough();
const CursorPageStatusEventDto = z
  .object({
    data: z.array(StatusEventDto),
    nextCursor: z.string().nullish(),
    hasMore: z.boolean(),
  })
  .passthrough();
const StatusPageAccessEventDto = z
  .object({
    id: z.string().uuid(),
    occurredAt: z.string().datetime({ offset: true }),
    eventType: z.string(),
    endUserEmail: z.string().nullish(),
    connectionId: z.string().uuid().nullish(),
    failureReason: z.string().nullish(),
    correlationId: z.string().nullish(),
    idpStatusCode: z.string().nullish(),
    clientIp: z.string().nullish(),
  })
  .passthrough();
const CursorPageStatusPageAccessEventDto = z
  .object({
    data: z.array(StatusPageAccessEventDto),
    nextCursor: z.string().nullish(),
    hasMore: z.boolean(),
  })
  .passthrough();
const WebhookEventDto = z
  .object({
    id: z.string().uuid(),
    inboxId: z.string().uuid(),
    receivedAt: z.string().datetime({ offset: true }),
    sizeBytes: z.number().int(),
    sourceIp: z.string().nullish(),
    headers: z.record(z.array(z.string())),
    method: z.string(),
    path: z.string(),
    query: z.record(z.array(z.string().nullable()).nullable()).nullish(),
    url: z.string().nullish(),
    host: z.string().nullish(),
    bodyPreview: z.string().nullish(),
    body: z.string().nullish(),
    sha256: z.string(),
    bodyTruncated: z.boolean().nullish(),
    rawUrl: z.string().nullish(),
  })
  .passthrough();
const CursorPageWebhookEventDto = z
  .object({
    data: z.array(WebhookEventDto),
    nextCursor: z.string().nullish(),
    hasMore: z.boolean(),
  })
  .passthrough();
const MonitorsSummaryDto = z
  .object({
    total: z.number().int(),
    up: z.number().int(),
    down: z.number().int(),
    degraded: z.number().int(),
    paused: z.number().int(),
    avgUptime24h: z.number().nullish(),
    avgUptime30d: z.number().nullish(),
  })
  .passthrough();
const IncidentsSummaryDto = z
  .object({
    active: z.number().int(),
    resolvedToday: z.number().int(),
    mttr30d: z.number().nullish(),
  })
  .passthrough();
const DashboardOverviewDto = z
  .object({ monitors: MonitorsSummaryDto, incidents: IncidentsSummaryDto })
  .passthrough();
const DayIncident = z
  .object({
    id: z.string().uuid(),
    title: z.string(),
    status: z.string(),
    impact: z.string(),
    scheduled: z.boolean(),
    startedAt: z.string().datetime({ offset: true }).nullish(),
    resolvedAt: z.string().datetime({ offset: true }).nullish(),
    affectedComponentNames: z.array(z.string()),
    affectedComponentIds: z.array(z.string().uuid()),
  })
  .passthrough();
const DefinitionDto = z
  .object({
    id: z.string().uuid(),
    organizationId: z.number().int(),
    name: z.string().min(1),
    slug: z.string().min(1),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const EnvironmentDto = z
  .object({
    id: z.string().uuid(),
    orgId: z.number().int(),
    name: z.string().min(1),
    slug: z.string().min(1),
    variables: z.record(z.string()),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
    monitorCount: z.number().int(),
    isDefault: z.boolean(),
  })
  .passthrough();
const LinkedIncidentDto = z
  .object({
    id: z.string().uuid(),
    monitorId: z.string().uuid(),
    status: z.string(),
    title: z.string().nullish(),
  })
  .passthrough();
const DefinitionHeadDto = z
  .object({
    definitionId: z.string().uuid(),
    environment: EnvironmentDto,
    revision: RevisionDto,
    activatedAt: z.string().datetime({ offset: true }),
    activatedBy: z.string().nullish(),
    reason: z.string().nullish(),
    rolledBackDigest: z.string().nullish(),
    linkedIncidents: z.array(LinkedIncidentDto).nullish(),
    note: z.string().nullish(),
    activatedByActor: ActorDisplayDto.nullish(),
  })
  .passthrough();
const DefinitionDetailDto = z
  .object({ definition: DefinitionDto, heads: z.array(DefinitionHeadDto) })
  .passthrough();
const DeleteChannelResult = z
  .object({
    affectedPolicies: z.number().int(),
    disabledPolicies: z.number().int(),
  })
  .passthrough();
const DeliveryAttemptDto = z
  .object({
    id: z.string().uuid(),
    deliveryId: z.string().uuid(),
    attemptNumber: z.number().int(),
    status: z.string(),
    responseStatusCode: z.number().int().nullish(),
    requestPayload: z.string().nullish(),
    responseBody: z.string().nullish(),
    errorMessage: z.string().nullish(),
    responseTimeMs: z.number().int().nullish(),
    externalId: z.string().nullish(),
    requestHeaders: z.record(z.string().nullable()).nullish(),
    attemptedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const Slot = z
  .object({
    startTime: z.string().datetime({ offset: true }),
    token: z.string(),
  })
  .passthrough();
const DemoAvailabilityDto = z.object({ slots: z.array(Slot) }).passthrough();
const DemoBookingDto = z
  .object({
    id: z.string().uuid(),
    state: z.string(),
    startTime: z.string().datetime({ offset: true }),
    timezone: z.string(),
    meetingUrl: z.string().nullish(),
    cancelUrl: z.string().nullish(),
    rescheduleUrl: z.string().nullish(),
    errorCode: z.string().nullish(),
  })
  .passthrough();
const DemoBookingRecoveryDto = z
  .object({ closed: z.boolean(), booking: DemoBookingDto.nullish() })
  .passthrough();
const DeployLockDto = z
  .object({
    id: z.string().uuid(),
    lockedBy: z.string().min(1),
    lockedAt: z.string().datetime({ offset: true }),
    expiresAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const DeviceAuthorizationDto = z
  .object({
    deviceCode: z.string().min(1),
    userCode: z.string().min(1),
    verificationUri: z.string().min(1),
    verificationUriComplete: z.string().min(1),
    expiresIn: z.number().int(),
    interval: z.number().int(),
  })
  .passthrough();
const DeviceTokenDto = z
  .object({
    status: z.string(),
    interval: z.number().int(),
    apiKey: z.string().nullish(),
    organizationId: z.number().int().nullish(),
    workspaceId: z.number().int().nullish(),
  })
  .passthrough();
const EmailDnsRecordDto = z
  .object({
    label: z.string().min(1),
    type: z.string().min(1),
    name: z.string().min(1),
    value: z.string().min(1),
    priority: z.number().int().nullish(),
    required: z.boolean(),
    found: z.boolean().nullish(),
    lastCheckedAt: z.string().datetime({ offset: true }).nullish(),
  })
  .passthrough();
const EmailDomainActivityBucketDto = z
  .object({
    hour: z.string().datetime({ offset: true }),
    messageCount: z.number().int(),
  })
  .passthrough();
const EmailDomainActivityDto = z
  .object({
    domainId: z.string().uuid(),
    buckets: z.array(EmailDomainActivityBucketDto),
  })
  .passthrough();
const EmailDomainDto = z
  .object({
    id: z.string().uuid(),
    name: z.string().min(1),
    workspaceId: z.number().int(),
    kind: z.string(),
    status: z.string(),
    mxVerified: z.boolean(),
    verificationToken: z.string().uuid().nullish(),
    verificationError: z.string().nullish(),
    verifiedAt: z.string().datetime({ offset: true }).nullish(),
    dnsRecords: z.array(EmailDnsRecordDto),
    retentionDays: z.number().int(),
    lastMessageAt: z.string().datetime({ offset: true }).nullish(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const EmailMessageSourceDto = z
  .object({ source: z.string(), truncated: z.boolean() })
  .passthrough();
const EntitlementResponse = z
  .object({
    tier: z.string(),
    entitlements: z.record(EntitlementDto),
    usage: z.record(z.number().int()),
    trialActive: z.boolean(),
    trialExpiresAt: z.string().datetime({ offset: true }).nullish(),
    subscriptionStatus: z.string().nullish(),
    usagePeriodStart: z.string().datetime({ offset: true }),
    syntheticsOverageCents: z.number().int().nullish(),
    capStops: z.record(z.string().nullable()).nullish(),
  })
  .passthrough();
const GlobalStatusSummaryDto = z
  .object({
    totalServices: z.number().int(),
    operationalCount: z.number().int(),
    degradedCount: z.number().int(),
    partialOutageCount: z.number().int(),
    majorOutageCount: z.number().int(),
    maintenanceCount: z.number().int(),
    unknownCount: z.number().int(),
    activeIncidentCount: z.number().int(),
    servicesWithIssues: z.array(ServiceCatalogDto),
  })
  .passthrough();
const HeartbeatPingResponse = z.object({ ok: z.boolean() }).passthrough();
const InboundWebhookHttpResponse = z
  .object({
    status: z.number().int().gte(200).lte(599),
    headers: z.record(z.string()),
    body: z.string().min(0).max(65536),
    contentType: z.string(),
    delayMs: z.number().int().gte(0).lte(30000),
  })
  .passthrough();
const IncidentUpdateDto = z
  .object({
    id: z.string().uuid(),
    incidentId: z.string().uuid(),
    oldStatus: z.string().nullish(),
    newStatus: z.string().nullish(),
    body: z.string().nullish(),
    createdBy: z.string().nullish(),
    notifySubscribers: z.boolean(),
    createdAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const LinkedStatusPageIncidentDto = z
  .object({
    id: z.string().uuid(),
    spIncidentId: z.string().uuid(),
    statusPageId: z.string().uuid(),
    statusPageName: z.string(),
    statusPageSlug: z.string(),
    title: z.string(),
    status: z.string(),
    impact: z.string(),
    scheduled: z.boolean(),
    publishedAt: z.string().datetime({ offset: true }).nullish(),
    connectionMode: z.string(),
    pageIncidentMode: z.string(),
  })
  .passthrough();
const IncidentTriggerDto = z
  .object({
    ruleType: z.string().nullish(),
    ruleIndex: z.number().int().nullish(),
    count: z.number().int().nullish(),
    threshold: z.number().int().nullish(),
    lastError: z.string().nullish(),
    firstFailedCheckAt: z.string().datetime({ offset: true }).nullish(),
    triggeringRun: RunDto.nullish(),
    source: z.string().min(1),
  })
  .passthrough();
const IncidentDetailDto = z
  .object({
    incident: IncidentDto,
    updates: z.array(IncidentUpdateDto),
    statusPageIncidents: z.array(LinkedStatusPageIncidentDto).nullish(),
    trigger: IncidentTriggerDto.nullish(),
  })
  .passthrough();
const IncidentTimelineDto = z
  .object({
    transitions: z.array(IncidentStateTransitionDto),
    triggeringEvaluations: z.array(RuleEvaluationDto),
    policySnapshot: PolicySnapshotDto.nullish(),
  })
  .passthrough();
const InjectEmailMessageResponse = z
  .object({
    eventId: z.string().uuid(),
    receivedAt: z.string().datetime({ offset: true }),
    inbox: z.string(),
  })
  .passthrough();
const IntegrationFieldDto = z
  .object({
    key: z.string(),
    label: z.string(),
    type: z.string(),
    required: z.boolean(),
    sensitive: z.boolean(),
    placeholder: z.string().nullish(),
    helpText: z.string().nullish(),
    options: z.array(z.string()).nullish(),
    default: z.string().nullish(),
  })
  .passthrough();
const IntegrationConfigSchemaDto = z
  .object({
    connectionFields: z.array(IntegrationFieldDto),
    channelFields: z.array(IntegrationFieldDto),
  })
  .passthrough();
const IntegrationDto = z
  .object({
    type: z.string(),
    name: z.string(),
    description: z.string(),
    logoUrl: z.string(),
    authType: z.string(),
    tierAvailability: z.string(),
    lifecycle: z.string(),
    setupGuideUrl: z.string(),
    configSchema: IntegrationConfigSchemaDto,
  })
  .passthrough();
const InviteDto = z
  .object({
    inviteId: z.number().int(),
    email: z.string(),
    roleOffered: z.string(),
    createdAt: z.string().datetime({ offset: true }),
    expiresAt: z.string().datetime({ offset: true }),
    consumedAt: z.string().datetime({ offset: true }).nullish(),
    revokedAt: z.string().datetime({ offset: true }).nullish(),
  })
  .passthrough();
const Item = z
  .object({
    monitor: MonitorDto,
    bucket: z.string(),
    worstRegion: z.string().nullish(),
    streakStartedAt: z.string().datetime({ offset: true }).nullish(),
    streakTruncated: z.boolean(),
    flakyRate: z.number().nullish(),
  })
  .passthrough();
const MaintenanceComponentRef = z
  .object({ id: z.string().uuid(), name: z.string(), status: z.string() })
  .passthrough();
const MaintenanceUpdateDto = z
  .object({
    id: z.string().uuid(),
    status: z.string(),
    body: z.string().nullish(),
    displayAt: z.string().datetime({ offset: true }).nullish(),
  })
  .passthrough();
const MaintenanceWindowDto = z
  .object({
    id: z.string().uuid(),
    monitorId: z.string().uuid().nullish(),
    organizationId: z.number().int(),
    startsAt: z.string().datetime({ offset: true }),
    endsAt: z.string().datetime({ offset: true }),
    repeatRule: z.string().nullish(),
    reason: z.string().nullish(),
    suppressAlerts: z.boolean(),
    createdAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const MemberDto = z
  .object({
    userId: z.number().int(),
    email: z.string(),
    name: z.string().nullish(),
    orgRole: z.string(),
    roleSource: z.string(),
    status: z.string(),
    createdAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const Meter = z
  .object({
    used: z.number().int(),
    included: z.number().int().nullish(),
    testRuns: z.number().int(),
  })
  .passthrough();
const MonitorAuthDto = z
  .object({
    id: z.string().uuid(),
    monitorId: z.string().uuid(),
    authType: z.string(),
    config: z.discriminatedUnion("type", [ApiKeyAuthConfigWireResponse, BasicAuthConfigWireResponse, BearerAuthConfigWireResponse, HeaderAuthConfigWireResponse]),
  })
  .passthrough();
const MonitorHistoryTickDto = z
  .object({ at: z.string().datetime({ offset: true }), outcome: z.string() })
  .passthrough();
const MonitorDisplayTickDto = z
  .object({
    at: z.string().datetime({ offset: true }),
    outcome: z.string(),
    runId: z.string().uuid().nullish(),
    failingRegions: z.array(z.string()),
    retryPassCount: z.number().int(),
  })
  .passthrough();
const MonitorBatchHistoryItemDto = z
  .object({
    id: z.string().uuid(),
    availability: z.number().nullish(),
    p95: z.number().nullish(),
    ticks: z.array(MonitorHistoryTickDto),
    displayTicks: z.array(MonitorDisplayTickDto).nullish(),
  })
  .passthrough();
const MonitorBatchHistoryDto = z
  .object({ monitors: z.array(MonitorBatchHistoryItemDto) })
  .passthrough();
const RegionStatusDto = z
  .object({
    region: z.string(),
    passed: z.boolean(),
    responseTimeMs: z.number().int().nullish(),
    timestamp: z.string().datetime({ offset: true }),
    severityHint: z.string().nullish(),
    failureReason: z.string().nullish(),
  })
  .passthrough();
const ResultSummaryDto = z
  .object({
    currentStatus: z.string(),
    latestPerRegion: z.array(RegionStatusDto),
    chartData: z.array(ChartBucketDto),
    uptime24h: z.number().nullish(),
    uptimeWindow: z.number().nullish(),
    lastPingAt: z.string().datetime({ offset: true }).nullish(),
  })
  .passthrough();
const MonitorBatchSummaryItemDto = z
  .object({ id: z.string().uuid(), summary: ResultSummaryDto })
  .passthrough();
const MonitorBatchSummaryDto = z
  .object({ monitors: z.array(MonitorBatchSummaryItemDto) })
  .passthrough();
const MonitorDriftCodeDto = z
  .object({
    liveDigest: z.string().min(1),
    gitDigest: z.string().min(1),
    drifted: z.boolean(),
  })
  .passthrough();
const MonitorDriftFieldDto = z
  .object({
    field: z.string().min(1),
    live: z.string().min(1),
    declared: z.string().min(1),
  })
  .passthrough();
const MonitorDriftSettingDto = z
  .object({
    field: z.string().min(1),
    live: z.string().min(1),
    git: z.string().min(1),
    changedAt: z.string().datetime({ offset: true }).nullish(),
    changedBy: UserDto.nullish(),
    reason: z.string().nullish(),
  })
  .passthrough();
const MonitorDriftDto = z
  .object({
    fields: z.array(MonitorDriftFieldDto),
    code: MonitorDriftCodeDto.nullish(),
    settings: z.array(MonitorDriftSettingDto).nullish(),
  })
  .passthrough();
const MonitorFacetValueDto = z
  .object({
    value: z.string().min(1),
    count: z.number().int(),
    worstState: z.string(),
    failing: z.number().int().nullish(),
    notRunning: z.number().int().nullish(),
    flaky: z.number().int().nullish(),
    owner: z.string().nullish(),
  })
  .passthrough();
const MonitorFacetDto = z
  .object({ field: z.string(), values: z.array(MonitorFacetValueDto) })
  .passthrough();
const MonitorListGroupDto = z
  .object({ key: z.string(), count: z.number().int() })
  .passthrough();
const MonitorFleetSummaryDto = z
  .object({
    window: z.string(),
    from: z.string().datetime({ offset: true }),
    to: z.string().datetime({ offset: true }),
    uptimePercent: z.number().nullish(),
    lastFailureBucketAt: z.string().datetime({ offset: true }).nullish(),
    openIncidentCount: z.number().int(),
    groups: z.array(MonitorListGroupDto),
    ticks: z.array(MonitorDisplayTickDto),
  })
  .passthrough();
const MonitorSourceSummaryDto = z
  .object({ owner: MonitorOwnerDto, count: z.number().int() })
  .passthrough();
const MonitorListFacetsDto = z
  .object({
    groups: z.array(MonitorListGroupDto),
    facets: z.array(MonitorFacetDto),
    sources: z.array(MonitorSourceSummaryDto).nullish(),
  })
  .passthrough();
const MonitorReference = z
  .object({ id: z.string().uuid(), name: z.string() })
  .passthrough();
const Region = z
  .object({
    region: z.string(),
    uptimePercent: z.number().nullish(),
    buckets: z.array(Bucket),
  })
  .passthrough();
const MonitorRegionalHealthDto = z
  .object({
    regionalDisplayHealth: z.string().nullish(),
    evaluationCycleId: z.string().uuid().nullish(),
    regions: z.array(Region),
    lastFailure: RunDto.nullish(),
    failingCycleCount: z.number().int().nullish(),
  })
  .passthrough();
const MonitorRunDurationMetricDto = z
  .object({
    monitorId: z.string().uuid(),
    sampleCount: z.number().int(),
    p50DurationMs: z.number().nullish(),
  })
  .passthrough();
const MonitorRunDurationBatchDto = z
  .object({
    from: z.string().datetime({ offset: true }),
    to: z.string().datetime({ offset: true }),
    monitors: z.array(MonitorRunDurationMetricDto),
  })
  .passthrough();
const MonitorRunDurationSummaryDto = z
  .object({
    from: z.string().datetime({ offset: true }),
    to: z.string().datetime({ offset: true }),
    sampleCount: z.number().int(),
    p50DurationMs: z.number().nullish(),
  })
  .passthrough();
const Point = z
  .object({
    at: z.string().datetime({ offset: true }),
    runId: z.string().uuid(),
    region: z.string(),
    outcome: z.string(),
    durationMs: z.number().int().nullish(),
  })
  .passthrough();
const MonitorRunSeriesDto = z
  .object({
    window: z.string(),
    from: z.string().datetime({ offset: true }),
    to: z.string().datetime({ offset: true }),
    uptimePercent: z.number().nullish(),
    previousUptimePercent: z.number().nullish(),
    buckets: z.array(Bucket),
    regions: z.array(Region),
    points: z.array(Point).nullish(),
    pointsTruncated: z.boolean(),
  })
  .passthrough();
const MonitorScheduleDto = z
  .object({ nextRunAt: z.string().datetime({ offset: true }).nullable() })
  .partial()
  .passthrough();
const SecretValueStampDto = z
  .object({
    environment: Summary,
    updatedAt: z.string().datetime({ offset: true }).nullish(),
    updatedBy: ActorDisplayDto.nullish(),
  })
  .passthrough();
const SecretDto = z
  .object({
    id: z.string().uuid(),
    key: z.string(),
    dekVersion: z.number().int(),
    valueHash: z.string(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
    usedByMonitors: z.array(MonitorReference).nullish(),
    valuesAt: z.array(Summary).nullish(),
    valueStamp: SecretValueStampDto.nullish(),
  })
  .passthrough();
const SecretRequestDto = z
  .object({
    key: z.string(),
    secret: SecretDto.nullish(),
    readiness: z.string(),
    fulfilledBy: z.string().nullish(),
    declaringFile: z.string().nullish(),
    declaringLocation: z.string().nullish(),
    lastResolvedAt: z.string().datetime({ offset: true }).nullish(),
    lastResolvedRunId: z.string().uuid().nullish(),
    demanded: z.boolean().nullish(),
    attached: z.boolean().nullish(),
    valueStamp: SecretValueStampDto.nullish(),
  })
  .passthrough();
const MonitorSecretRequestsDto = z
  .object({
    environment: EnvironmentDto,
    requests: z.array(SecretRequestDto),
    undemanded: z.array(SecretRequestDto).nullish(),
  })
  .passthrough();
const MonitorSessionDto = z
  .object({
    lifecycle: z.string(),
    reusePolicy: z.string(),
    setupFile: z.string(),
    signsInAs: z.string().nullish(),
    expiresAt: z.string().datetime({ offset: true }).nullish(),
    cookieNames: z.array(z.string()),
    storageKeys: z.array(z.string()),
    sizeBytes: z.number().int().nullish(),
    lastRejectedRunId: z.string().uuid().nullish(),
    updatedAt: z.string().datetime({ offset: true }).nullish(),
    capturedAt: z.string().datetime({ offset: true }).nullish(),
    captureRunId: z.string().uuid().nullish(),
    defaultSession: z.boolean().nullish(),
  })
  .passthrough();
const MonitorSettingsPreviewDto = z
  .object({
    estimatedRunsPerMonth: z.number().int(),
    meter: z.string().nullish(),
    capped: z.boolean(),
    included: z.number().int().nullish(),
    used: z.number().int(),
    remaining: z.number().int().nullish(),
  })
  .passthrough();
const MonitorTestResultDto = z
  .object({
    passed: z.boolean(),
    error: z.string().nullish(),
    statusCode: z.number().int().nullish(),
    responseTimeMs: z.number().int().nullish(),
    responseHeaders: z
      .record(z.array(z.string().nullable()).nullable())
      .nullish(),
    bodyPreview: z.string().nullish(),
    responseSizeBytes: z.number().int().nullish(),
    redirectCount: z.number().int().nullish(),
    finalUrl: z.string().nullish(),
    assertionResults: z.array(AssertionTestResultDto),
    warnings: z.array(z.string().nullable()).nullish(),
  })
  .passthrough();
const MonitorUsage = z
  .object({
    monitorId: z.string().uuid(),
    monitorName: z.string().nullish(),
    deleted: z.boolean(),
    meter: z.string(),
    runs: z.number().int(),
    testRuns: z.number().int(),
  })
  .passthrough();
const MonitorValidationFindingDto = z
  .object({
    severity: z.string(),
    code: z.string(),
    message: z.string(),
    field: z.string().nullish(),
    have: z.number().int().nullish(),
    limit: z.number().int().nullish(),
    plan: z.string().nullish(),
    upgradeUrl: z.string().nullish(),
    environment: z.string().nullish(),
    secretKey: z.string().nullish(),
    runtimeId: z.string().nullish(),
    monitorIndex: z.number().int().nullish(),
  })
  .passthrough();
const MonitorValidationProjectionDto = z
  .object({
    monitorIndex: z.number().int(),
    environment: z.string().nullish(),
    usage: MonitorUsageProjectionDto,
  })
  .passthrough();
const MonitorValidationResultDto = z
  .object({
    findings: z.array(MonitorValidationFindingDto),
    projections: z.array(MonitorValidationProjectionDto),
  })
  .passthrough();
const MonitorVersionDto = z
  .object({
    id: z.string().uuid(),
    monitorId: z.string().uuid(),
    version: z.number().int(),
    snapshot: MonitorDto,
    changedById: z.number().int().nullish(),
    changedVia: z.string(),
    changeSummary: z.string().nullish(),
    createdAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const MonthlyUptimeBucketDto = z
  .object({
    month: z.string(),
    uptimePercentage: z.number().nullish(),
    trackedDays: z.number().int(),
    majorOutageSeconds: z.number().int(),
    partialOutageSeconds: z.number().int(),
  })
  .passthrough();
const NetworkTimingDto = z
  .object({
    dnsMs: z.number().int().nullable(),
    connectMs: z.number().int().nullable(),
    tlsMs: z.number().int().nullable(),
    waitingMs: z.number().int().nullable(),
    transferMs: z.number().int().nullable(),
  })
  .partial()
  .passthrough();
const NetworkRowDto = z
  .object({
    id: z.string().min(1),
    stepId: z.string().nullish(),
    source: z.string().min(1),
    method: z.string().min(1),
    url: z.string().min(1),
    resourceType: z.string().min(1),
    isNavigation: z.boolean(),
    status: z.number().int().nullish(),
    durationMs: z.number().int().nullish(),
    encodedBodySize: z.number().int().nullish(),
    startedOffsetMs: z.number().int().nullish(),
    failure: z.string().nullish(),
    redirectedFromUrl: z.string().nullish(),
    timing: NetworkTimingDto.nullish(),
    requestHeaders: z.record(z.string()),
    responseHeaders: z.record(z.string()),
    requestBody: z.string(),
    responseBody: z.string(),
    requestBodyTruncated: z.boolean(),
    responseBodyTruncated: z.boolean(),
    curl: z.string().min(1),
    traceActionIndex: z.number().int().nullish(),
  })
  .passthrough();
const NoSlaContext = z
  .object({
    reason: z.string().nullable(),
    historicalClaim: z.string().nullable(),
    supportSla: z.string().nullable(),
    enterpriseNote: z.string().nullable(),
  })
  .partial()
  .passthrough();
const NotificationDto = z
  .object({
    id: z.number().int(),
    type: z.string(),
    title: z.string(),
    body: z.string().nullish(),
    resourceType: z.string().nullish(),
    resourceId: z.string().nullish(),
    read: z.boolean(),
    createdAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const MatchRuleWireResponse = z
  .object({
    type: z.string(),
    value: z.string().nullish(),
    monitorIds: z.array(z.string().uuid()).nullish(),
    regions: z.array(z.string()).nullish(),
    values: z.array(z.string()).nullish(),
  })
  .passthrough();
const EscalationStepWireResponse = z
  .object({
    delayMinutes: z.number().int().gte(0),
    channelIds: z.array(z.string().uuid()).min(1),
    requireAck: z.boolean().nullish(),
    repeatIntervalSeconds: z.number().int().gte(1).nullish(),
  })
  .passthrough();
const EscalationChainWireResponse = z
  .object({
    steps: z.array(EscalationStepWireResponse).min(1),
    onResolve: z.string().nullish(),
    onReopen: z.string().nullish(),
  })
  .passthrough();
const NotificationPolicyWindowStatsDto = z
  .object({
    fires: z.number().int(),
    acknowledgements: z.number().int(),
    ackableFires: z.number().int(),
    expired: z.number().int(),
    sends: z.number().int(),
    failedSends: z.number().int(),
    medianAckSeconds: z.number().int().nullish(),
    deepestStepReached: z.number().int().nullish(),
    lastFiredAt: z.string().datetime({ offset: true }).nullish(),
    lastFiredIncidentId: z.string().uuid().nullish(),
  })
  .passthrough();
const NotificationPolicyDto = z
  .object({
    id: z.string().uuid(),
    organizationId: z.number().int(),
    name: z.string().min(1),
    description: z.string().nullish(),
    matchRules: z.array(MatchRuleWireResponse),
    escalation: EscalationChainWireResponse,
    enabled: z.boolean(),
    priority: z.number().int(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
    stats7d: NotificationPolicyWindowStatsDto.nullish(),
    stats30d: NotificationPolicyWindowStatsDto.nullish(),
    lastFiredAt: z.string().datetime({ offset: true }).nullish(),
    lastFiredIncidentId: z.string().uuid().nullish(),
  })
  .passthrough();
const OfficialSla = z
  .object({
    percentage: z.string().nullable(),
    scope: z.string().nullable(),
    measurement: z.string().nullable(),
    exclusions: z.string().nullable(),
    appliesToPlans: z.array(z.string()).nullable(),
    notCovered: z.string().nullable(),
  })
  .partial()
  .passthrough();
const OrganizationDto = z
  .object({
    id: z.number().int(),
    name: z.string(),
    email: z.string().nullable(),
    size: z.string().nullish(),
    industry: z.string().nullish(),
    websiteUrl: z.string().nullish(),
  })
  .passthrough();
const OrgSsoRoleMappingDto = z
  .object({
    id: z.string().uuid(),
    idpGroup: z.string(),
    role: z.string(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const OrgSsoRoleMappingPreviewDto = z
  .object({ changedMemberCount: z.number().int() })
  .passthrough();
const OrgSsoSettingsDto = z
  .object({
    enforced: z.boolean(),
    jitEnabled: z.boolean(),
    defaultRole: z.string(),
    enforcementReady: z.boolean(),
    groupAttribute: z.string(),
  })
  .passthrough();
const OverviewStepCellDto = z
  .object({
    id: z.string(),
    outcome: z.string().min(1),
    at: z.string().nullish(),
  })
  .passthrough();
const OverviewStepDto = z
  .object({
    index: z.number().int(),
    name: z.string().min(1),
    p50Ms: z.number().nullish(),
    p95Ms: z.number().nullish(),
    p99Ms: z.number().nullish(),
    failed: z.number().int(),
    firstTryPercent: z.number().nullish(),
    flakeRetries: z.number().int().nullish(),
    cells: z.array(OverviewStepCellDto),
    expected: z.string().nullish(),
    received: z.string().nullish(),
    error: z.string().nullish(),
    region: z.string().nullish(),
    failedAt: z.string().nullish(),
    latestFailedRunId: z.string().uuid().nullish(),
  })
  .passthrough();
const OverviewStepsDto = z.object({ steps: z.array(OverviewStepDto) }).passthrough();
const PollChartBucketDto = z
  .object({
    bucket: z.string().datetime({ offset: true }),
    uptimePercent: z.number().nullish(),
    avgResponseTimeMs: z.number().nullish(),
    totalPolls: z.number().int(),
  })
  .passthrough();
const PricingTier = z
  .object({
    name: z.string(),
    slaPercentage: z.string().nullish(),
    priceFrom: z.string().nullish(),
  })
  .passthrough();
const RegionBucketDto = z
  .object({
    from: z.string().datetime({ offset: true }),
    to: z.string().datetime({ offset: true }),
    p50: z.number().nullish(),
    p95: z.number().nullish(),
    p99: z.number().nullish(),
    total: z.number().int(),
    passed: z.number().int(),
  })
  .passthrough();
const RegionDto = z
  .object({ id: z.string(), displayName: z.string() })
  .passthrough();
const RegionSeriesDto = z
  .object({
    region: z.string(),
    uptimePercent: z.number().nullish(),
    buckets: z.array(RegionBucketDto),
  })
  .passthrough();
const RegionResultSeriesDto = z
  .object({
    window: z.string(),
    bucketSeconds: z.number().int(),
    previousUptimePercent: z.number().nullish(),
    regions: z.array(RegionSeriesDto),
  })
  .passthrough();
const RelatedIncidentsResponse = z
  .object({ data: z.array(IncidentDto), total: z.number().int() })
  .passthrough();
const ResourceGroupDeleteBlockerDto = z
  .object({
    statusPageId: z.string().uuid(),
    statusPageName: z.string().min(1),
    statusPageSlug: z.string().min(1),
    componentId: z.string().uuid(),
    componentName: z.string().min(1),
    hostname: z.string().nullish(),
  })
  .passthrough();
const RetryStrategyWireResponse = z
  .object({
    type: z.string(),
    maxRetries: z.number().int(),
    interval: z.number().int(),
  })
  .passthrough();
const ResourceGroupHealthDto = z
  .object({
    status: z.string(),
    totalMembers: z.number().int(),
    operationalCount: z.number().int(),
    activeIncidents: z.number().int(),
    thresholdStatus: z.string().nullish(),
    failingCount: z.number().int().nullish(),
    healthBreachedSince: z.string().datetime({ offset: true }).nullish(),
    healthEvaluatedAt: z.string().datetime({ offset: true }).nullish(),
  })
  .passthrough();
const ResourceGroupMemberIncidentMarkDto = z
  .object({
    at: z.string().datetime({ offset: true }),
    incidentId: z.string().uuid().nullish(),
    severity: z.string().nullish(),
  })
  .passthrough();
const ResourceGroupMemberDto = z
  .object({
    id: z.string().uuid(),
    groupId: z.string().uuid(),
    memberType: z.string(),
    monitorId: z.string().uuid().nullish(),
    serviceId: z.string().uuid().nullish(),
    name: z.string().nullish(),
    slug: z.string().nullish(),
    subscriptionId: z.string().uuid().nullish(),
    status: z.string(),
    effectiveFrequency: z.string().nullish(),
    createdAt: z.string().datetime({ offset: true }),
    uptime24h: z.number().nullish(),
    chartData: z.array(z.number()).nullish(),
    avgLatencyMs: z.number().nullish(),
    p95LatencyMs: z.number().nullish(),
    lastCheckedAt: z.string().datetime({ offset: true }).nullish(),
    monitorType: z.string().nullish(),
    environmentName: z.string().nullish(),
    groupMembershipCount: z.number().int().nullish(),
    failingSince: z.string().datetime({ offset: true }).nullish(),
    alertCollapsed: z.boolean().nullish(),
    incidentMarks: z.array(ResourceGroupMemberIncidentMarkDto).nullish(),
  })
  .passthrough();
const ResourceGroupDto = z
  .object({
    id: z.string().uuid(),
    organizationId: z.number().int(),
    name: z.string().min(1),
    slug: z.string().min(1),
    description: z.string().nullish(),
    alertPolicyId: z.string().uuid().nullish(),
    alertChannelIds: z.array(z.string().uuid()).nullish(),
    defaultFrequency: z.number().int().nullish(),
    defaultRegions: z.array(z.string()).nullish(),
    defaultRetryStrategy: RetryStrategyWireResponse.nullish(),
    defaultAlertChannels: z.array(z.string().uuid()).nullish(),
    defaultEnvironmentId: z.string().uuid().nullish(),
    healthThresholdType: z.string().nullish(),
    healthThresholdValue: z.number().nullish(),
    suppressMemberAlerts: z.boolean(),
    confirmationDelaySeconds: z.number().int().nullish(),
    recoveryCooldownMinutes: z.number().int().nullish(),
    health: ResourceGroupHealthDto,
    members: z.array(ResourceGroupMemberDto).nullish(),
    deleteBlockedBy: z.array(ResourceGroupDeleteBlockerDto).nullish(),
    openRegionIncident: IncidentDto.nullish(),
    managedBy: z.string().nullish(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const RevisionDiffHunkDto = z
  .object({
    path: z.string().min(1),
    change: z.string(),
    left: z.string().nullish(),
    right: z.string().nullish(),
  })
  .passthrough();
const RevisionDiffDto = z
  .object({
    left: RevisionDto,
    right: RevisionDto,
    hunks: z.array(RevisionDiffHunkDto),
  })
  .passthrough();
const RevisionFilesDto = z
  .object({ entrypoint: z.string(), files: z.record(z.string()) })
  .passthrough();
const RollbackPreviewDto = z
  .object({
    target: RevisionDto,
    current: DefinitionHeadDto.nullish(),
    affectedMonitors: z.array(MonitorDto),
  })
  .passthrough();
const RunArtifactDto = z
  .object({
    id: z.string().uuid(),
    organizationId: z.number().int(),
    runId: z.string().uuid(),
    stepId: z.string().uuid().nullish(),
    kind: z.string(),
    lifecycle: z.string(),
    captureReason: z.string().nullish(),
    byteSize: z.number().int().nullish(),
    contentType: z.string().nullish(),
    durationMs: z.number().int().nullish(),
    viewport: ArtifactViewport.nullish(),
    expiresAt: z.string().datetime({ offset: true }).nullish(),
    expectedByteSize: z.number().int().nullish(),
    encodeEtaMs: z.number().int().nullish(),
    traceMeta: ArtifactTraceMeta.nullish(),
    createdAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const RunStepDto = z
  .object({
    id: z.string().uuid(),
    organizationId: z.number().int(),
    runId: z.string().uuid(),
    caseId: z.string().uuid(),
    attempt: z.number().int(),
    index: z.number().int(),
    title: z.string(),
    category: z.string(),
    status: z.string(),
    startedAt: z.string().datetime({ offset: true }).nullish(),
    finishedAt: z.string().datetime({ offset: true }).nullish(),
    durationMs: z.number().int().nullish(),
    error: z.string().nullish(),
    assertion: z.record(JsonValue.nullable()).nullish(),
  })
  .passthrough();
const RunCaseDto = z
  .object({
    id: z.string().uuid(),
    organizationId: z.number().int(),
    runId: z.string().uuid(),
    attempt: z.number().int(),
    index: z.number().int(),
    title: z.string(),
    file: z.string().nullish(),
    status: z.string(),
    startedAt: z.string().datetime({ offset: true }).nullish(),
    finishedAt: z.string().datetime({ offset: true }).nullish(),
    durationMs: z.number().int().nullish(),
    steps: z.array(RunStepDto),
  })
  .passthrough();
const RunEventDto = z
  .object({
    id: z.string().uuid(),
    organizationId: z.number().int(),
    runId: z.string().uuid(),
    seq: z.number().int(),
    type: z.string(),
    caseId: z.string().uuid().nullish(),
    stepId: z.string().uuid().nullish(),
    artifactId: z.string().uuid().nullish(),
    payload: z.record(JsonValue),
    createdAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const RunOutcomeCountDto = z
  .object({ outcome: z.string(), count: z.number().int() })
  .passthrough();
const Value = z
  .object({
    value: z.string(),
    count: z.number().int(),
    failedCount: z.number().int().nullish(),
    outcomeCounts: z.array(RunOutcomeCountDto).nullish(),
  })
  .passthrough();
const RunFacetDto = z
  .object({ field: z.string(), values: z.array(Value) })
  .passthrough();
const RunHistogramBucketDto = z
  .object({
    start: z.string().datetime({ offset: true }),
    counts: z.array(RunOutcomeCountDto),
  })
  .passthrough();
const RunMetricsSummaryDto = z
  .object({
    from: z.string().datetime({ offset: true }),
    to: z.string().datetime({ offset: true }),
    matchingRunCount: z.number().int(),
    durationSampleCount: z.number().int(),
    p95DurationMs: z.number().nullish(),
    evidenceEligibleRunCount: z.number().int(),
    evidenceUnknownPolicyRunCount: z.number().int(),
    evidenceIncompleteRunCount: z.number().int().nullish(),
    evidenceProcessingRunCount: z.number().int().nullish(),
    evidenceNoEvidencePolicyRunCount: z.number().int().nullish(),
    evidenceCompleteRunCount: z.number().int().nullish(),
    availableArtifactCount: z.number().int().nullish(),
    processingArtifactCount: z.number().int().nullish(),
    failedArtifactCount: z.number().int().nullish(),
    expiredArtifactCount: z.number().int().nullish(),
    missingArtifactKindCount: z.number().int().nullish(),
    intentionalNoEvidenceArtifactCount: z.number().int().nullish(),
    outcomeCounts: z.array(RunOutcomeCountDto).nullish(),
    excludedRunCount: z.number().int().nullish(),
    cycleCount: z.number().int().nullish(),
    failedCycleCount: z.number().int().nullish(),
    displayGroupCount: z.number().int().nullish(),
    healthVotingP95DurationMs: z.number().nullish(),
    sessionLastRunAt: z.string().datetime({ offset: true }).nullish(),
    buckets: z.array(RunHistogramBucketDto).nullish(),
    facets: z.array(RunFacetDto).nullish(),
  })
  .passthrough();
const RunMonitorStripDto = z
  .object({
    failingCount: z.number().int(),
    flakyCount: z.number().int(),
    healthyCount: z.number().int(),
    unclassifiedCount: z.number().int(),
    monitors: z.array(Item),
  })
  .passthrough();
const RunnerLogLiveEvent = z
  .object({ ts: z.string(), line: z.string().min(1) })
  .passthrough();
const RunnerRegionStatusDto = z
  .object({ id: z.string(), status: z.string() })
  .passthrough();
const RunnerRegionStatusesDto = z
  .object({ regions: z.array(RunnerRegionStatusDto) })
  .passthrough();
const RunNetworkDto = z
  .object({
    data: z.array(NetworkRowDto),
    caseDurationMs: z.number().int().nullish(),
    nextCursor: z.string().nullish(),
    hasMore: z.boolean(),
  })
  .passthrough();
const RunTraceSummaryDto = z
  .object({
    runId: z.string().uuid(),
    failedActions: z.array(z.string()),
    failedRequests: z.array(z.string()),
    consoleErrors: z.array(z.string()),
    text: z.string(),
    truncated: z.boolean(),
  })
  .passthrough();
const ScheduledMaintenanceDto = z
  .object({
    id: z.string().uuid(),
    externalId: z.string(),
    title: z.string(),
    status: z.string(),
    impact: z.string().nullish(),
    shortlink: z.string().nullish(),
    scheduledFor: z.string().datetime({ offset: true }).nullish(),
    scheduledUntil: z.string().datetime({ offset: true }).nullish(),
    startedAt: z.string().datetime({ offset: true }).nullish(),
    completedAt: z.string().datetime({ offset: true }).nullish(),
    affectedComponents: z.array(MaintenanceComponentRef),
    updates: z.array(MaintenanceUpdateDto),
  })
  .passthrough();
const SecretAuditDto = z
  .object({
    updatedAt: z.string().datetime({ offset: true }).nullable(),
    updatedBy: UserDto.nullable(),
  })
  .partial()
  .passthrough();
const SecretUsageDto = z.object({ monitors: z.array(MonitorDto) }).passthrough();
const SenderDomainDto = z
  .object({
    id: z.string().uuid(),
    domain: z.string().min(1),
    status: z.string(),
    failureReason: z.string().nullish(),
    records: z.array(EmailDnsRecordDto),
    verifiedAt: z.string().datetime({ offset: true }).nullish(),
    lastCheckedAt: z.string().datetime({ offset: true }).nullish(),
    pendingSince: z.string().datetime({ offset: true }),
    createdAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const SeoMetadataDto = z
  .object({
    shortDescription: z.string().nullable(),
    description: z.string().nullable(),
    about: z.string().nullable(),
  })
  .partial()
  .passthrough();
const ServiceBreakdown = z
  .object({
    service: z.string(),
    slaPercentage: z.string().nullish(),
    scope: z.string().nullish(),
    notes: z.string().nullish(),
  })
  .passthrough();
const ServiceComponentDto = z
  .object({
    id: z.string().uuid(),
    externalId: z.string(),
    name: z.string(),
    status: z.string(),
    description: z.string().nullish(),
    groupId: z.string().uuid().nullish(),
    position: z.number().int().nullish(),
    showcase: z.boolean(),
    onlyShowIfDegraded: z.boolean(),
    startDate: z.string().datetime({ offset: true }).nullish(),
    vendorCreatedAt: z.string().datetime({ offset: true }).nullish(),
    lifecycleStatus: z.string(),
    dataType: z.string(),
    hasUptime: z.boolean(),
    region: z.string().nullish(),
    groupName: z.string().nullish(),
    displayAggregatedUptime: z.boolean(),
    childCount: z.number().int().nullish(),
    uptime: ComponentUptimeSummaryDto.nullish(),
    statusChangedAt: z.string().datetime({ offset: true }).nullish(),
    firstSeenAt: z.string().datetime({ offset: true }),
    lastSeenAt: z.string().datetime({ offset: true }),
    isGroup: z.boolean(),
  })
  .passthrough();
const ServiceDayDetailDto = z
  .object({
    date: z.string(),
    overallUptimePercentage: z.number().nullish(),
    totalPartialOutageSeconds: z.number().int(),
    totalMajorOutageSeconds: z.number().int(),
    totalDegradedSeconds: z.number().int(),
    components: z.array(ComponentImpact),
    incidents: z.array(DayIncident),
  })
  .passthrough();
const ServiceStatusDto = z
  .object({
    overallStatus: z.string(),
    lastPolledAt: z.string().datetime({ offset: true }).nullish(),
  })
  .passthrough();
const ServiceIncidentDto = z
  .object({
    id: z.string().uuid(),
    serviceId: z.string().uuid(),
    serviceSlug: z.string().nullish(),
    serviceName: z.string().nullish(),
    externalId: z.string().nullish(),
    title: z.string(),
    status: z.string(),
    impact: z.string().nullish(),
    startedAt: z.string().datetime({ offset: true }).nullish(),
    resolvedAt: z.string().datetime({ offset: true }).nullish(),
    updatedAt: z.string().datetime({ offset: true }).nullish(),
    shortlink: z.string().nullish(),
    detectedAt: z.string().datetime({ offset: true }).nullish(),
    vendorCreatedAt: z.string().datetime({ offset: true }).nullish(),
    affectedRegions: z.array(z.string()).nullish(),
  })
  .passthrough();
const SourceUrls = z
  .object({
    slaPage: z.string().nullable(),
    pricingPage: z.string().nullable(),
    tosPage: z.string().nullable(),
    statusPage: z.string().nullable(),
    allSlasPage: z.string().nullable(),
  })
  .partial()
  .passthrough();
const SlaDataDto = z
  .object({
    slaType: z.string().nullable(),
    officialSla: OfficialSla.nullable(),
    serviceBreakdown: z.array(ServiceBreakdown).nullable(),
    pricingTiers: z.array(PricingTier).nullable(),
    creditPolicy: CreditPolicy.nullable(),
    noSlaContext: NoSlaContext.nullable(),
    sourceUrls: SourceUrls.nullable(),
    lastResearched: z.string().nullable(),
    researchNotes: z.string().nullable(),
  })
  .partial()
  .passthrough();
const ServiceDetailDto = z
  .object({
    id: z.string().uuid(),
    slug: z.string(),
    name: z.string(),
    category: z.string().nullish(),
    officialStatusUrl: z.string().nullish(),
    developerContext: z.string().nullish(),
    logoUrl: z.string().nullish(),
    adapterType: z.string(),
    pollingIntervalSeconds: z.number().int(),
    lifecycleStatus: z.string(),
    enabled: z.boolean(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
    currentStatus: ServiceStatusDto.nullish(),
    recentIncidents: z.array(ServiceIncidentDto),
    components: z.array(ServiceComponentDto),
    componentsSummary: ComponentsSummaryDto.nullish(),
    uptime: ComponentUptimeSummaryDto.nullish(),
    activeMaintenances: z.array(ScheduledMaintenanceDto),
    dataCompleteness: z.string(),
    slaPublished: z.boolean(),
    seoMetadata: SeoMetadataDto.nullish(),
    slaData: SlaDataDto.nullish(),
    relatedServices: z.array(ServiceCatalogDto).nullish(),
  })
  .passthrough();
const ServiceIncidentUpdateDto = z
  .object({
    status: z.string(),
    body: z.string().nullish(),
    displayAt: z.string().datetime({ offset: true }).nullish(),
  })
  .passthrough();
const ServiceIncidentDetailDto = z
  .object({
    id: z.string().uuid(),
    title: z.string(),
    status: z.string(),
    impact: z.string().nullish(),
    startedAt: z.string().datetime({ offset: true }).nullish(),
    resolvedAt: z.string().datetime({ offset: true }).nullish(),
    detectedAt: z.string().datetime({ offset: true }).nullish(),
    shortlink: z.string().nullish(),
    affectedComponents: z.array(z.string()).nullish(),
    affectedRegions: z.array(z.string()).nullish(),
    updates: z.array(ServiceIncidentUpdateDto),
  })
  .passthrough();
const ServiceLiveStatusDto = z
  .object({
    overallStatus: z.string().nullish(),
    componentStatuses: z.array(ComponentStatusDto),
    activeIncidentCount: z.number().int(),
    lastPolledAt: z.string().nullish(),
  })
  .passthrough();
const ServicePollSummaryDto = z
  .object({
    uptimePercentage: z.number().nullish(),
    totalPolls: z.number().int(),
    passedPolls: z.number().int(),
    avgResponseTimeMs: z.number().nullish(),
    p95ResponseTimeMs: z.number().nullish(),
    window: z.string(),
    chartData: z.array(PollChartBucketDto),
  })
  .passthrough();
const ServiceSubscriptionDto = z
  .object({
    subscriptionId: z.string().uuid(),
    serviceId: z.string().uuid(),
    slug: z.string().min(1),
    name: z.string().min(1),
    category: z.string().nullish(),
    officialStatusUrl: z.string().nullish(),
    adapterType: z.string().min(1),
    pollingIntervalSeconds: z.number().int(),
    enabled: z.boolean(),
    logoUrl: z.string().nullish(),
    overallStatus: z.string().nullish(),
    componentId: z.string().uuid().nullish(),
    component: ServiceComponentDto.nullish(),
    alertSensitivity: z.string().min(1),
    alertChannelIds: z.array(z.string().uuid()).nullish(),
    subscribedAt: z.string().datetime({ offset: true }),
    boundStatusPageComponents: z.array(StatusPageBoundComponentDto).nullish(),
  })
  .passthrough();
const UptimeBucketDto = z
  .object({
    timestamp: z.string().datetime({ offset: true }),
    uptimePct: z.number().nullish(),
    totalPolls: z.number().int(),
  })
  .passthrough();
const ServiceUptimeResponse = z
  .object({
    overallUptimePct: z.number().nullish(),
    period: z.string(),
    granularity: z.string(),
    buckets: z.array(UptimeBucketDto),
    source: z.string().nullish(),
  })
  .passthrough();
const SignedDownload = z
  .object({
    url: z.string().min(1),
    expiresAt: z.string().datetime({ offset: true }),
    filename: z.string().min(1),
    contentType: z.string().min(1),
    sizeBytes: z.number().int(),
  })
  .passthrough();
const SingleValueResponseAcknowledgeAllIncidentsResponse = z
  .object({ data: AcknowledgeAllIncidentsResponse })
  .passthrough();
const SingleValueResponseAlertChannelDto = z
  .object({ data: AlertChannelDto })
  .passthrough();
const SingleValueResponseAlertDeliveryDto = z
  .object({ data: AlertDeliveryDto })
  .passthrough();
const SingleValueResponseApiKeyCreateResponse = z
  .object({ data: ApiKeyCreateResponse })
  .passthrough();
const SingleValueResponseApiKeyDto = z.object({ data: ApiKeyDto }).passthrough();
const SingleValueResponseArtifactDownloadDto = z
  .object({ data: ArtifactDownloadDto })
  .passthrough();
const SingleValueResponseAuthMeResponse = z
  .object({ data: AuthMeResponse })
  .passthrough();
const SingleValueResponseBatchComponentUptimeDto = z
  .object({ data: BatchComponentUptimeDto })
  .passthrough();
const SingleValueResponseBulkMonitorActionResult = z
  .object({ data: BulkMonitorActionResult })
  .passthrough();
const SingleValueResponseBundleCheckResultDto = z
  .object({ data: BundleCheckResultDto })
  .passthrough();
const SingleValueResponseBundleDto = z.object({ data: BundleDto }).passthrough();
const SingleValueResponseCheckTraceDto = z
  .object({ data: CheckTraceDto })
  .passthrough();
const SingleValueResponseCreateDraftRevisionResponse = z
  .object({ data: CreateDraftRevisionResponse })
  .passthrough();
const SingleValueResponseDashboardOverviewDto = z
  .object({ data: DashboardOverviewDto })
  .passthrough();
const SingleValueResponseDefinitionDetailDto = z
  .object({ data: DefinitionDetailDto })
  .passthrough();
const SingleValueResponseDefinitionHeadDto = z
  .object({ data: DefinitionHeadDto })
  .passthrough();
const SingleValueResponseDeployLockDto = z
  .object({ data: DeployLockDto })
  .passthrough();
const SingleValueResponseDeviceAuthorizationDto = z
  .object({ data: DeviceAuthorizationDto })
  .passthrough();
const SingleValueResponseDeviceTokenDto = z
  .object({ data: DeviceTokenDto })
  .passthrough();
const SingleValueResponseEmailDomainDto = z
  .object({ data: EmailDomainDto })
  .passthrough();
const SingleValueResponseEmailMessageDto = z
  .object({ data: EmailMessageDto })
  .passthrough();
const SingleValueResponseEmailMessageSourceDto = z
  .object({ data: EmailMessageSourceDto })
  .passthrough();
const SingleValueResponseEntitlementResponse = z
  .object({ data: EntitlementResponse })
  .passthrough();
const SingleValueResponseEnvironmentDto = z
  .object({ data: EnvironmentDto })
  .passthrough();
const SingleValueResponseGlobalStatusSummaryDto = z
  .object({ data: GlobalStatusSummaryDto })
  .passthrough();
const SingleValueResponseIncidentDetailDto = z
  .object({ data: IncidentDetailDto })
  .passthrough();
const SingleValueResponseIncidentPolicyDto = z
  .object({ data: IncidentPolicyDto })
  .passthrough();
const SingleValueResponseIncidentTimelineDto = z
  .object({ data: IncidentTimelineDto })
  .passthrough();
const SingleValueResponseIncidentTriggerDto = z
  .object({ data: IncidentTriggerDto })
  .passthrough();
const SingleValueResponseInjectEmailMessageResponse = z
  .object({ data: InjectEmailMessageResponse })
  .passthrough();
const SingleValueResponseInviteDto = z.object({ data: InviteDto }).passthrough();
const SingleValueResponseListEmailDomainActivityDto = z
  .object({ data: z.array(EmailDomainActivityDto) })
  .passthrough();
const SingleValueResponseListRegionDto = z
  .object({ data: z.array(RegionDto) })
  .passthrough();
const SingleValueResponseListUUID = z
  .object({ data: z.array(z.string().uuid()) })
  .passthrough();
const WebhookInboxActivityBucketDto = z
  .object({
    hour: z.string().datetime({ offset: true }),
    eventCount: z.number().int(),
  })
  .passthrough();
const WebhookInboxActivityDto = z
  .object({
    inboxId: z.string().uuid(),
    buckets: z.array(WebhookInboxActivityBucketDto),
  })
  .passthrough();
const SingleValueResponseListWebhookInboxActivityDto = z
  .object({ data: z.array(WebhookInboxActivityDto) })
  .passthrough();
const SingleValueResponseLong = z.object({ data: z.number().int() }).passthrough();
const SingleValueResponseMaintenanceWindowDto = z
  .object({ data: MaintenanceWindowDto })
  .passthrough();
const SingleValueResponseMonitorAssertionDto = z
  .object({ data: MonitorAssertionDto })
  .passthrough();
const SingleValueResponseMonitorAuthDto = z
  .object({ data: MonitorAuthDto })
  .passthrough();
const SingleValueResponseMonitorBatchHistoryDto = z
  .object({ data: MonitorBatchHistoryDto })
  .passthrough();
const SingleValueResponseMonitorBatchSummaryDto = z
  .object({ data: MonitorBatchSummaryDto })
  .passthrough();
const SingleValueResponseMonitorDriftDto = z
  .object({ data: MonitorDriftDto })
  .passthrough();
const SingleValueResponseMonitorDto = z.object({ data: MonitorDto }).passthrough();
const SingleValueResponseMonitorFleetSummaryDto = z
  .object({ data: MonitorFleetSummaryDto })
  .passthrough();
const SingleValueResponseMonitorListFacetsDto = z
  .object({ data: MonitorListFacetsDto })
  .passthrough();
const SingleValueResponseMonitorRegionalHealthDto = z
  .object({ data: MonitorRegionalHealthDto })
  .passthrough();
const SingleValueResponseMonitorRunDurationBatchDto = z
  .object({ data: MonitorRunDurationBatchDto })
  .passthrough();
const SingleValueResponseMonitorRunDurationSummaryDto = z
  .object({ data: MonitorRunDurationSummaryDto })
  .passthrough();
const SingleValueResponseMonitorRunSeriesDto = z
  .object({ data: MonitorRunSeriesDto })
  .passthrough();
const SingleValueResponseMonitorScheduleDto = z
  .object({ data: MonitorScheduleDto })
  .passthrough();
const SingleValueResponseMonitorSecretRequestsDto = z
  .object({ data: MonitorSecretRequestsDto })
  .passthrough();
const SingleValueResponseMonitorSessionDto = z
  .object({ data: MonitorSessionDto })
  .passthrough();
const SingleValueResponseMonitorSettingsPreviewDto = z
  .object({ data: MonitorSettingsPreviewDto })
  .passthrough();
const SingleValueResponseMonitorTestResultDto = z
  .object({ data: MonitorTestResultDto })
  .passthrough();
const SingleValueResponseMonitorUsageProjectionDto = z
  .object({ data: MonitorUsageProjectionDto })
  .passthrough();
const SingleValueResponseMonitorValidationResultDto = z
  .object({ data: MonitorValidationResultDto })
  .passthrough();
const SingleValueResponseMonitorVersionDto = z
  .object({ data: MonitorVersionDto })
  .passthrough();
const SingleValueResponseNetworkRowDto = z
  .object({ data: NetworkRowDto })
  .passthrough();
const SingleValueResponseNotificationDispatchDto = z
  .object({ data: NotificationDispatchDto })
  .passthrough();
const SingleValueResponseNotificationPolicyDto = z
  .object({ data: NotificationPolicyDto })
  .passthrough();
const SingleValueResponseOrganizationDto = z
  .object({ data: OrganizationDto })
  .passthrough();
const SingleValueResponseOrgSsoRoleMappingDto = z
  .object({ data: OrgSsoRoleMappingDto })
  .passthrough();
const SingleValueResponseOrgSsoRoleMappingPreviewDto = z
  .object({ data: OrgSsoRoleMappingPreviewDto })
  .passthrough();
const SingleValueResponseOrgSsoSettingsDto = z
  .object({ data: OrgSsoSettingsDto })
  .passthrough();
const SingleValueResponseOverviewStepsDto = z
  .object({ data: OverviewStepsDto })
  .passthrough();
const SingleValueResponsePolicySnapshotDto = z
  .object({ data: PolicySnapshotDto.nullable() })
  .passthrough();
const SingleValueResponseRegionResultSeriesDto = z
  .object({ data: RegionResultSeriesDto })
  .passthrough();
const SingleValueResponseResourceGroupDto = z
  .object({ data: ResourceGroupDto })
  .passthrough();
const SingleValueResponseResourceGroupHealthDto = z
  .object({ data: ResourceGroupHealthDto })
  .passthrough();
const SingleValueResponseResourceGroupMemberDto = z
  .object({ data: ResourceGroupMemberDto })
  .passthrough();
const SingleValueResponseResultSummaryDto = z
  .object({ data: ResultSummaryDto })
  .passthrough();
const SingleValueResponseRevisionDiffDto = z
  .object({ data: RevisionDiffDto })
  .passthrough();
const SingleValueResponseRevisionDto = z.object({ data: RevisionDto }).passthrough();
const SingleValueResponseRevisionFilesDto = z
  .object({ data: RevisionFilesDto })
  .passthrough();
const SingleValueResponseRollbackPreviewDto = z
  .object({ data: RollbackPreviewDto })
  .passthrough();
const SingleValueResponseRunDto = z.object({ data: RunDto }).passthrough();
const SingleValueResponseRunMetricsSummaryDto = z
  .object({ data: RunMetricsSummaryDto })
  .passthrough();
const SingleValueResponseRunMonitorStripDto = z
  .object({ data: RunMonitorStripDto })
  .passthrough();
const SingleValueResponseRunnerRegionStatusesDto = z
  .object({ data: RunnerRegionStatusesDto })
  .passthrough();
const SingleValueResponseRuntimeProfileDto = z
  .object({ data: RuntimeProfileDto })
  .passthrough();
const SingleValueResponseRunTraceSummaryDto = z
  .object({ data: RunTraceSummaryDto })
  .passthrough();
const SingleValueResponseSecretAuditDto = z
  .object({ data: SecretAuditDto })
  .passthrough();
const SingleValueResponseSecretDto = z.object({ data: SecretDto }).passthrough();
const SingleValueResponseSecretUsageDto = z
  .object({ data: SecretUsageDto })
  .passthrough();
const SingleValueResponseSenderDomainDto = z
  .object({ data: SenderDomainDto })
  .passthrough();
const SingleValueResponseServiceDayDetailDto = z
  .object({ data: ServiceDayDetailDto })
  .passthrough();
const SingleValueResponseServiceDetailDto = z
  .object({ data: ServiceDetailDto })
  .passthrough();
const SingleValueResponseServiceIncidentDetailDto = z
  .object({ data: ServiceIncidentDetailDto })
  .passthrough();
const SingleValueResponseServiceLiveStatusDto = z
  .object({ data: ServiceLiveStatusDto })
  .passthrough();
const SingleValueResponseServicePollSummaryDto = z
  .object({ data: ServicePollSummaryDto })
  .passthrough();
const SingleValueResponseServiceSubscriptionDto = z
  .object({ data: ServiceSubscriptionDto })
  .passthrough();
const SingleValueResponseServiceUptimeResponse = z
  .object({ data: ServiceUptimeResponse })
  .passthrough();
const SingleValueResponseSignedDownload = z
  .object({ data: SignedDownload })
  .passthrough();
const SsoCertificateDto = z
  .object({
    id: z.string().uuid(),
    fingerprintSha256: z.string(),
    subject: z.string(),
    notBefore: z.string().datetime({ offset: true }),
    notAfter: z.string().datetime({ offset: true }),
    source: z.string(),
    createdAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const SingleValueResponseSsoCertificateDto = z
  .object({ data: SsoCertificateDto })
  .passthrough();
const SsoDomainDto = z
  .object({
    id: z.string().uuid(),
    domain: z.string(),
    verificationToken: z.string(),
    verifiedAt: z.string().datetime({ offset: true }).nullish(),
    createdAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const SsoConnectionDto = z
  .object({
    id: z.string().uuid(),
    statusPageId: z.string().uuid().nullish(),
    name: z.string(),
    enabled: z.boolean(),
    signInScope: z.string(),
    provider: z.string().nullish(),
    spEntityId: z.string(),
    acsUrl: z.string(),
    acsChangedAt: z.string().datetime({ offset: true }).nullish(),
    idpEntityId: z.string().nullish(),
    idpSsoUrl: z.string().nullish(),
    idpMetadataUrl: z.string().nullish(),
    metadataFetchedAt: z.string().datetime({ offset: true }).nullish(),
    metadataError: z.string().nullish(),
    domains: z.array(SsoDomainDto),
    certificates: z.array(SsoCertificateDto),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const SingleValueResponseSsoConnectionDto = z
  .object({ data: SsoConnectionDto })
  .passthrough();
const SsoConnectionTestDto = z
  .object({
    id: z.string().uuid(),
    status: z.string(),
    failureReason: z.string().nullish(),
    failureMessage: z.string().nullish(),
    correlationId: z.string().nullish(),
    idpStatusCode: z.string().nullish(),
    idpStatusMessage: z.string().nullish(),
    assertedIssuer: z.string().nullish(),
    assertedEmail: z.string().nullish(),
    assertedName: z.string().nullish(),
    createdAt: z.string().datetime({ offset: true }),
    completedAt: z.string().datetime({ offset: true }).nullish(),
  })
  .passthrough();
const SingleValueResponseSsoConnectionTestDto = z
  .object({ data: SsoConnectionTestDto })
  .passthrough();
const SingleValueResponseSsoDomainDto = z
  .object({ data: SsoDomainDto })
  .passthrough();
const StaffSessionsRevokedDto = z
  .object({ revoked: z.number().int() })
  .passthrough();
const SingleValueResponseStaffSessionsRevokedDto = z
  .object({ data: StaffSessionsRevokedDto })
  .passthrough();
const StatusPageAccessPolicyDto = z
  .object({
    sessionAbsoluteTtlSeconds: z.number().int(),
    sessionIdleTtlSeconds: z.number().int(),
    explicit: z.boolean(),
    updatedAt: z.string().datetime({ offset: true }).nullish(),
  })
  .passthrough();
const SingleValueResponseStatusPageAccessPolicyDto = z
  .object({ data: StatusPageAccessPolicyDto })
  .passthrough();
const StatusPageAudienceDeletePreviewDto = z
  .object({
    losingAccessCount: z.number().int(),
    componentIds: z.array(z.string().uuid()),
    componentGroupIds: z.array(z.string().uuid()),
  })
  .passthrough();
const SingleValueResponseStatusPageAudienceDeletePreviewDto = z
  .object({ data: StatusPageAudienceDeletePreviewDto })
  .passthrough();
const StatusPageAudienceDto = z
  .object({
    id: z.string().uuid(),
    statusPageId: z.string().uuid(),
    name: z.string(),
    componentIds: z.array(z.string().uuid()),
    componentGroupIds: z.array(z.string().uuid()),
    emails: z.array(z.string()),
    domains: z.array(z.string()),
    endUserCount: z.number().int(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const SingleValueResponseStatusPageAudienceDto = z
  .object({ data: StatusPageAudienceDto })
  .passthrough();
const StatusPageComponentDto = z
  .object({
    id: z.string().uuid(),
    statusPageId: z.string().uuid(),
    groupId: z.string().uuid().nullish(),
    name: z.string().min(1),
    description: z.string().nullish(),
    type: z.string(),
    monitorId: z.string().uuid().nullish(),
    resourceGroupId: z.string().uuid().nullish(),
    serviceSubscriptionId: z.string().uuid().nullish(),
    serviceSlug: z.string().nullish(),
    serviceName: z.string().nullish(),
    currentStatus: z.string(),
    notMonitored: z.boolean().nullish(),
    overrideStatus: z.string().nullish(),
    overrideReason: z.string().nullish(),
    overrideExpiresAt: z.string().datetime({ offset: true }).nullish(),
    overrideActor: z.number().int().nullish(),
    showUptime: z.boolean(),
    displayOrder: z.number().int(),
    pageOrder: z.number().int(),
    excludeFromOverall: z.boolean(),
    audienceRestricted: z.boolean().optional().default(false),
    startDate: z.string().datetime({ offset: true }).nullish(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const SingleValueResponseStatusPageComponentDto = z
  .object({ data: StatusPageComponentDto })
  .passthrough();
const StatusPageComponentGroupDto = z
  .object({
    id: z.string().uuid(),
    statusPageId: z.string().uuid(),
    name: z.string(),
    description: z.string().nullish(),
    displayOrder: z.number().int(),
    pageOrder: z.number().int(),
    defaultOpen: z.boolean(),
    audienceRestricted: z.boolean().optional().default(false),
    components: z.array(StatusPageComponentDto).nullish(),
    status: z.string().optional().default("OPERATIONAL"),
    notMonitored: z.boolean().nullish(),
    componentCount: z.number().int().optional().default(0),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const SingleValueResponseStatusPageComponentGroupDto = z
  .object({ data: StatusPageComponentGroupDto })
  .passthrough();
const StatusPageCustomDomainDto = z
  .object({
    id: z.string().uuid(),
    hostname: z.string(),
    status: z.string(),
    verificationMethod: z.string(),
    verificationToken: z.string(),
    verificationCnameTarget: z.string(),
    verifiedAt: z.string().datetime({ offset: true }).nullish(),
    verificationError: z.string().nullish(),
    cfCustomHostnameId: z.string().nullish(),
    cfSslStatus: z.string().nullish(),
    sslActiveAt: z.string().datetime({ offset: true }).nullish(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
    primary: z.boolean(),
  })
  .passthrough();
const SingleValueResponseStatusPageCustomDomainDto = z
  .object({ data: StatusPageCustomDomainDto })
  .passthrough();
const SingleValueResponseStatusPageDto = z
  .object({ data: StatusPageDto })
  .passthrough();
const StatusPageEndUserBulkDeactivationDto = z
  .object({
    matched: z.number().int(),
    unknown: z.number().int(),
    unknownEmails: z.array(z.string()),
  })
  .passthrough();
const SingleValueResponseStatusPageEndUserBulkDeactivationDto = z
  .object({ data: StatusPageEndUserBulkDeactivationDto })
  .passthrough();
const StatusPageEndUserBulkSignOutDto = z
  .object({
    matched: z.number().int(),
    unknown: z.number().int(),
    unknownEmails: z.array(z.string()),
  })
  .passthrough();
const SingleValueResponseStatusPageEndUserBulkSignOutDto = z
  .object({ data: StatusPageEndUserBulkSignOutDto })
  .passthrough();
const StatusPageEndUserDto = z
  .object({
    id: z.string().uuid(),
    email: z.string(),
    name: z.string().nullish(),
    status: z.string(),
    lastSignInAt: z.string().datetime({ offset: true }).nullish(),
    createdAt: z.string().datetime({ offset: true }),
    source: z.string(),
    ssoConnection: SsoConnectionDto.nullish(),
    inviteSent: z.boolean().nullish(),
  })
  .passthrough();
const SingleValueResponseStatusPageEndUserDto = z
  .object({ data: StatusPageEndUserDto })
  .passthrough();
const StatusPageEndUserInviteDto = z
  .object({
    id: z.string().uuid(),
    endUser: StatusPageEndUserDto,
    sentAt: z.string().datetime({ offset: true }),
    expiresAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const SingleValueResponseStatusPageEndUserInviteDto = z
  .object({ data: StatusPageEndUserInviteDto })
  .passthrough();
const StatusPageEndUserInviteSkipDto = z
  .object({ email: z.string(), reason: z.string() })
  .passthrough();
const StatusPageEndUserInviteResultDto = z
  .object({
    invited: z.array(StatusPageEndUserInviteDto),
    skipped: z.array(StatusPageEndUserInviteSkipDto),
  })
  .passthrough();
const SingleValueResponseStatusPageEndUserInviteResultDto = z
  .object({ data: StatusPageEndUserInviteResultDto })
  .passthrough();
const StatusPageEndUserStatsDto = z
  .object({
    active: z.number().int(),
    activeSso: z.number().int(),
    invited: z.number().int(),
    expiredInvites: z.number().int(),
    deactivated: z.number().int(),
    signIns: z.number().int(),
    failedSignIns: z.number().int(),
  })
  .passthrough();
const SingleValueResponseStatusPageEndUserStatsDto = z
  .object({ data: StatusPageEndUserStatsDto })
  .passthrough();
const StatusPageGroupMemberDto = z
  .object({
    statusPageId: z.string().uuid(),
    key: z.string().min(1),
    position: z.number().int(),
    slug: z.string().min(1),
    name: z.string().min(1),
    visibility: z.string(),
    url: z.string().min(1),
  })
  .passthrough();
const StatusPageGroupDto = z
  .object({
    id: z.string().uuid(),
    organizationId: z.number().int(),
    workspaceId: z.number().int(),
    name: z.string().min(1),
    slug: z.string().min(1),
    mode: z.string(),
    url: z.string().min(1),
    defaultStatusPageId: z.string().uuid().nullish(),
    members: z.array(StatusPageGroupMemberDto),
    customDomain: StatusPageCustomDomainDto.nullish(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const SingleValueResponseStatusPageGroupDto = z
  .object({ data: StatusPageGroupDto })
  .passthrough();
const StatusPageIncidentComponentDto = z
  .object({
    statusPageComponentId: z.string().uuid(),
    componentStatus: z.string(),
    componentName: z.string(),
  })
  .passthrough();
const StatusPageIncidentUpdateDto = z
  .object({
    id: z.string().uuid(),
    status: z.string(),
    body: z.string(),
    createdBy: z.string().nullish(),
    createdByUserId: z.number().int().nullish(),
    notifySubscribers: z.boolean(),
    createdAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const StatusPageIncidentDto = z
  .object({
    id: z.string().uuid(),
    statusPageId: z.string().uuid(),
    title: z.string().min(1),
    status: z.string(),
    impact: z.string(),
    scheduled: z.boolean(),
    scheduledFor: z.string().datetime({ offset: true }).nullish(),
    scheduledUntil: z.string().datetime({ offset: true }).nullish(),
    autoResolve: z.boolean(),
    incidentId: z.string().uuid().nullish(),
    templateId: z.string().uuid().nullish(),
    reminderLeadMinutes: z.array(z.number().int()).nullish(),
    backfilled: z.boolean().optional().default(false),
    postmortemPublishedAt: z.string().datetime({ offset: true }).nullish(),
    postmortemNotifiedAt: z.string().datetime({ offset: true }).nullish(),
    startedAt: z.string().datetime({ offset: true }),
    publishedAt: z.string().datetime({ offset: true }).nullish(),
    resolvedAt: z.string().datetime({ offset: true }).nullish(),
    createdByUserId: z.number().int().nullish(),
    postmortemBody: z.string().nullish(),
    postmortemUrl: z.string().nullish(),
    affectedComponents: z.array(StatusPageIncidentComponentDto).nullish(),
    updates: z.array(StatusPageIncidentUpdateDto).nullish(),
    audienceIds: z.array(z.string().uuid()),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const SingleValueResponseStatusPageIncidentDto = z
  .object({ data: StatusPageIncidentDto })
  .passthrough();
const SingleValueResponseStatusPageIncidentUpdateDto = z
  .object({ data: StatusPageIncidentUpdateDto })
  .passthrough();
const StatusPageMeasuredUptimeDayDto = z
  .object({
    date: z.string().datetime({ offset: true }),
    totalChecks: z.number().int(),
    passedChecks: z.number().int(),
    uptimePercentage: z.number().nullish(),
  })
  .passthrough();
const StatusPageMeasuredComponentUptimeDto = z
  .object({
    source: z.string(),
    componentId: z.string().uuid(),
    monitorId: z.string().uuid(),
    trackingSince: z.string().nullish(),
    days: z.array(StatusPageMeasuredUptimeDayDto),
  })
  .passthrough();
const SingleValueResponseStatusPageMeasuredComponentUptimeDto = z
  .object({ data: StatusPageMeasuredComponentUptimeDto })
  .passthrough();
const StatusPageMonthlyUptimeDto = z
  .object({
    components: z.record(z.array(MonthlyUptimeBucketDto)),
    groups: z.record(z.array(MonthlyUptimeBucketDto)),
  })
  .passthrough();
const SingleValueResponseStatusPageMonthlyUptimeDto = z
  .object({ data: StatusPageMonthlyUptimeDto })
  .passthrough();
const StatusPageNotificationDeliveryDto = z
  .object({
    id: z.string().uuid(),
    statusPageId: z.string().uuid(),
    subscriberId: z.string().uuid(),
    destination: z.string().nullish(),
    channel: z.string(),
    incidentId: z.string().uuid().nullish(),
    incidentUpdateId: z.string().uuid().nullish(),
    eventType: z.string(),
    status: z.string(),
    attemptCount: z.number().int(),
    lastAttemptAt: z.string().datetime({ offset: true }).nullish(),
    nextRetryAt: z.string().datetime({ offset: true }).nullish(),
    deliveredAt: z.string().datetime({ offset: true }).nullish(),
    errorMessage: z.string().nullish(),
    createdAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const SingleValueResponseStatusPageNotificationDeliveryDto = z
  .object({ data: StatusPageNotificationDeliveryDto })
  .passthrough();
const StatusPageReportGroupDto = z
  .object({
    id: z.string().uuid(),
    name: z.string().min(1),
    componentIds: z.array(z.string().uuid()),
    uptimePercentage: z.number().nullish(),
    trackedDays: z.number().int(),
    downtimeMinutes: z.number().int(),
    majorOutageMinutes: z.number().int(),
    partialOutageMinutes: z.number().int(),
    incidentCount: z.number().int(),
    incidentIds: z.array(z.string().uuid()),
  })
  .passthrough();
const StatusPageReportComponentDto = z
  .object({
    id: z.string().uuid(),
    name: z.string().min(1),
    groupId: z.string().uuid().nullish(),
    uptimePercentage: z.number().nullish(),
    trackedDays: z.number().int(),
    downtimeMinutes: z.number().int(),
    majorOutageMinutes: z.number().int(),
    partialOutageMinutes: z.number().int(),
    incidentCount: z.number().int(),
    incidentIds: z.array(z.string().uuid()),
  })
  .passthrough();
const StatusPageReportIncidentDto = z
  .object({
    id: z.string().uuid(),
    title: z.string().min(1),
    impact: z.string(),
    status: z.string(),
    startedAt: z.string().datetime({ offset: true }),
    resolvedAt: z.string().datetime({ offset: true }).nullish(),
    componentIds: z.array(z.string().uuid()),
  })
  .passthrough();
const StatusPageReportDto = z
  .object({
    from: z.string(),
    to: z.string(),
    groups: z.array(StatusPageReportGroupDto),
    components: z.array(StatusPageReportComponentDto),
    incidents: z.array(StatusPageReportIncidentDto),
  })
  .passthrough();
const SingleValueResponseStatusPageReportDto = z
  .object({ data: StatusPageReportDto })
  .passthrough();
const StatusPageSenderTestDto = z
  .object({
    from: z.string().min(1),
    replyTo: z.string().nullish(),
    to: z.string().min(1),
  })
  .passthrough();
const SingleValueResponseStatusPageSenderTestDto = z
  .object({ data: StatusPageSenderTestDto })
  .passthrough();
const StatusPageSubscriberBulkResultDto = z
  .object({
    matched: z.number().int(),
    unknown: z.number().int(),
    unknownIds: z.array(z.string().uuid()),
  })
  .passthrough();
const SingleValueResponseStatusPageSubscriberBulkResultDto = z
  .object({ data: StatusPageSubscriberBulkResultDto })
  .passthrough();
const StatusPageSubscriberDto = z
  .object({
    id: z.string().uuid(),
    email: z.string().nullish(),
    channel: z.string(),
    destination: z.string(),
    componentIds: z.array(z.string().uuid()).nullish(),
    componentGroupIds: z.array(z.string().uuid()).nullish(),
    confirmed: z.boolean(),
    source: z.string().nullish(),
    confirmationSent: z.boolean().nullish(),
    createdAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const SingleValueResponseStatusPageSubscriberDto = z
  .object({ data: StatusPageSubscriberDto })
  .passthrough();
const StatusPageSubscriberImportErrorDto = z
  .object({
    row: z.number().int(),
    code: z.string(),
    field: z.string().nullish(),
    message: z.string(),
  })
  .passthrough();
const StatusPageSubscriberImportResultDto = z
  .object({
    created: z.number().int(),
    updated: z.number().int(),
    errors: z.array(StatusPageSubscriberImportErrorDto),
  })
  .passthrough();
const SingleValueResponseStatusPageSubscriberImportResultDto = z
  .object({ data: StatusPageSubscriberImportResultDto })
  .passthrough();
const StatusPageTemplateComponentWireResponse = z
  .object({ componentId: z.string().uuid(), status: z.string() })
  .passthrough();
const StatusPageTemplateStageWireResponse = z
  .object({
    body: z.string().min(0).max(10000),
    components: z
      .array(StatusPageTemplateComponentWireResponse)
      .max(200)
      .nullish(),
  })
  .passthrough();
const StatusPageTemplateDto = z
  .object({
    id: z.string().uuid(),
    statusPageId: z.string().uuid(),
    kind: z.string(),
    name: z.string(),
    title: z.string(),
    impact: z.string(),
    initialStatus: z.string(),
    components: z.array(StatusPageTemplateComponentWireResponse),
    stages: z.record(StatusPageTemplateStageWireResponse),
    notifySubscribers: z.boolean(),
    defaultDurationMinutes: z.number().int().nullish(),
    autoResolve: z.boolean().nullish(),
    reminderLeadMinutes: z.array(z.number().int()).nullish(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const SingleValueResponseStatusPageTemplateDto = z
  .object({ data: StatusPageTemplateDto })
  .passthrough();
const StatusPageTemplateRenderDto = z
  .object({
    title: z.string(),
    body: z.string().nullish(),
    components: z.array(StatusPageTemplateComponentWireResponse),
  })
  .passthrough();
const SingleValueResponseStatusPageTemplateRenderDto = z
  .object({ data: StatusPageTemplateRenderDto })
  .passthrough();
const StatusPageVisibilityChangePreviewDto = z
  .object({
    convertedSubscribers: z.number().int(),
    invitedEndUsers: z.number().int(),
    droppedUnconfirmed: z.number().int(),
    convertedWithoutSso: z.number().int().nullish(),
  })
  .passthrough();
const SingleValueResponseStatusPageVisibilityChangePreviewDto = z
  .object({ data: StatusPageVisibilityChangePreviewDto })
  .passthrough();
const SingleValueResponseString = z.object({ data: z.string() }).passthrough();
const SyntheticsFamilyMetricsDto = z
  .object({
    availabilityFrom: z.string().datetime({ offset: true }),
    availabilityTo: z.string().datetime({ offset: true }),
    monitorCount: z.number().int(),
    measuredMonitorCount: z.number().int(),
    checkCount: z.number().int(),
    passedCheckCount: z.number().int(),
    availabilityPercent: z.number().nullish(),
    flakyFrom: z.string().datetime({ offset: true }),
    flakyTo: z.string().datetime({ offset: true }),
    flakyMonitorCount: z.number().int(),
  })
  .passthrough();
const SingleValueResponseSyntheticsFamilyMetricsDto = z
  .object({ data: SyntheticsFamilyMetricsDto })
  .passthrough();
const SyntheticsUsagePeriodDto = z
  .object({
    periodStart: z.string().datetime({ offset: true }),
    periodEnd: z.string().datetime({ offset: true }),
    browser: Meter,
    api: Meter,
    monitors: z.array(MonitorUsage),
  })
  .passthrough();
const SingleValueResponseSyntheticsUsagePeriodDto = z
  .object({ data: SyntheticsUsagePeriodDto })
  .passthrough();
const SingleValueResponseTagDto = z.object({ data: TagDto }).passthrough();
const TestChannelResult = z
  .object({
    success: z.boolean(),
    message: z.string(),
    channelId: z.string().uuid().nullish(),
    route: z.string().nullish(),
    noRoute: z.boolean().nullish(),
  })
  .passthrough();
const SingleValueResponseTestChannelResult = z
  .object({ data: TestChannelResult })
  .passthrough();
const TestMatchResult = z
  .object({
    matched: z.boolean(),
    matchedRules: z.array(z.string()),
    unmatchedRules: z.array(z.string()),
  })
  .passthrough();
const SingleValueResponseTestMatchResult = z
  .object({ data: TestMatchResult })
  .passthrough();
const TriggerRunRef = z
  .object({
    id: z.string().uuid(),
    region: z.string().min(1),
    phase: z.string(),
    url: z.string().min(1),
  })
  .passthrough();
const TriggerRunsResponse = z
  .object({
    triggerId: z.string().uuid(),
    billedRuns: z.number().int(),
    runs: z.array(TriggerRunRef),
  })
  .passthrough();
const SingleValueResponseTriggerRunsResponse = z
  .object({ data: TriggerRunsResponse })
  .passthrough();
const UptimeDto = z
  .object({
    uptimePercentage: z.number().nullish(),
    totalChecks: z.number().int(),
    passedChecks: z.number().int(),
    avgLatencyMs: z.number().nullish(),
    p95LatencyMs: z.number().nullish(),
    p50LatencyMs: z.number().nullish(),
    incidentCount: z.number().int(),
    firstTryPercent: z.number().nullish(),
    retryCount: z.number().int().nullish(),
  })
  .passthrough();
const SingleValueResponseUptimeDto = z.object({ data: UptimeDto }).passthrough();
const WebhookEndpointDto = z
  .object({
    id: z.string().uuid(),
    url: z.string(),
    description: z.string().nullish(),
    subscribedEvents: z.array(z.string()),
    enabled: z.boolean(),
    consecutiveFailures: z.number().int(),
    disabledReason: z.string().nullish(),
    disabledAt: z.string().datetime({ offset: true }).nullish(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const SingleValueResponseWebhookEndpointDto = z
  .object({ data: WebhookEndpointDto })
  .passthrough();
const SingleValueResponseWebhookEventDto = z
  .object({ data: WebhookEventDto })
  .passthrough();
const WebhookInboxDto = z
  .object({
    id: z.string().uuid(),
    workspaceId: z.number().int(),
    name: z.string().min(1),
    status: z.string(),
    publicToken: z.string().min(1),
    httpUrl: z.string().min(1),
    httpResponse: InboundWebhookHttpResponse,
    cors: z.boolean(),
    retentionDays: z.number().int(),
    maxEvents: z.number().int(),
    lastEventAt: z.string().datetime({ offset: true }).nullish(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const SingleValueResponseWebhookInboxDto = z
  .object({ data: WebhookInboxDto })
  .passthrough();
const WebhookSigningSecretDto = z
  .object({ configured: z.boolean(), maskedSecret: z.string().nullish() })
  .passthrough();
const SingleValueResponseWebhookSigningSecretDto = z
  .object({ data: WebhookSigningSecretDto })
  .passthrough();
const WebhookTestResult = z
  .object({
    success: z.boolean(),
    statusCode: z.number().int().nullish(),
    message: z.string(),
    durationMs: z.number().int().nullish(),
  })
  .passthrough();
const SingleValueResponseWebhookTestResult = z
  .object({ data: WebhookTestResult })
  .passthrough();
const WorkspaceDto = z
  .object({
    id: z.number().int(),
    createdAt: z.string().datetime({ offset: true }),
    updatedAt: z.string().datetime({ offset: true }),
    name: z.string().min(1),
    orgId: z.number().int(),
    runtimeProfile: RuntimeProfileDto.nullish(),
  })
  .passthrough();
const SingleValueResponseWorkspaceDto = z
  .object({ data: WorkspaceDto })
  .passthrough();
const TableValueResultAlertChannelDto = z
  .object({
    data: z.array(AlertChannelDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultAlertDeliveryDto = z
  .object({
    data: z.array(AlertDeliveryDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultApiKeyDto = z
  .object({
    data: z.array(ApiKeyDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultAuditEventDto = z
  .object({
    data: z.array(AuditEventDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultCategoryDto = z
  .object({
    data: z.array(CategoryDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultComponentUptimeDayDto = z
  .object({
    data: z.array(ComponentUptimeDayDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultDefinitionDto = z
  .object({
    data: z.array(DefinitionDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultDeliveryAttemptDto = z
  .object({
    data: z.array(DeliveryAttemptDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultEmailDomainDto = z
  .object({
    data: z.array(EmailDomainDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultEnvironmentDto = z
  .object({
    data: z.array(EnvironmentDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultInboundEmailLink = z
  .object({
    data: z.array(InboundEmailLink),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultInboundOtpCode = z
  .object({
    data: z.array(InboundOtpCode),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultIncidentDto = z
  .object({
    data: z.array(IncidentDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultIncidentStateTransitionDto = z
  .object({
    data: z.array(IncidentStateTransitionDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultIntegrationDto = z
  .object({
    data: z.array(IntegrationDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultInviteDto = z
  .object({
    data: z.array(InviteDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultMaintenanceWindowDto = z
  .object({
    data: z.array(MaintenanceWindowDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultMemberDto = z
  .object({
    data: z.array(MemberDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultMonitorDto = z
  .object({
    data: z.array(MonitorDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultMonitorSessionDto = z
  .object({
    data: z.array(MonitorSessionDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultMonitorVersionDto = z
  .object({
    data: z.array(MonitorVersionDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultNotificationDispatchDto = z
  .object({
    data: z.array(NotificationDispatchDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultNotificationDto = z
  .object({
    data: z.array(NotificationDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultNotificationPolicyDto = z
  .object({
    data: z.array(NotificationPolicyDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultOrgSsoRoleMappingDto = z
  .object({
    data: z.array(OrgSsoRoleMappingDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultResourceGroupDto = z
  .object({
    data: z.array(ResourceGroupDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultRevisionDto = z
  .object({
    data: z.array(RevisionDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultRuleEvaluationDto = z
  .object({
    data: z.array(RuleEvaluationDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultRunArtifactDto = z
  .object({
    data: z.array(RunArtifactDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultRunCaseDto = z
  .object({
    data: z.array(RunCaseDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultRuntimeProfileDto = z
  .object({
    data: z.array(RuntimeProfileDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultScheduledMaintenanceDto = z
  .object({
    data: z.array(ScheduledMaintenanceDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultSecretDto = z
  .object({
    data: z.array(SecretDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultSenderDomainDto = z
  .object({
    data: z.array(SenderDomainDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultServiceComponentDto = z
  .object({
    data: z.array(ServiceComponentDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultServiceIncidentDto = z
  .object({
    data: z.array(ServiceIncidentDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultServiceSubscriptionDto = z
  .object({
    data: z.array(ServiceSubscriptionDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultSsoConnectionDto = z
  .object({
    data: z.array(SsoConnectionDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultStatusPageAudienceDto = z
  .object({
    data: z.array(StatusPageAudienceDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultStatusPageComponentDto = z
  .object({
    data: z.array(StatusPageComponentDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultStatusPageComponentGroupDto = z
  .object({
    data: z.array(StatusPageComponentGroupDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultStatusPageCustomDomainDto = z
  .object({
    data: z.array(StatusPageCustomDomainDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultStatusPageDto = z
  .object({
    data: z.array(StatusPageDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultStatusPageEndUserDto = z
  .object({
    data: z.array(StatusPageEndUserDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultStatusPageEndUserInviteDto = z
  .object({
    data: z.array(StatusPageEndUserInviteDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultStatusPageGroupDto = z
  .object({
    data: z.array(StatusPageGroupDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultStatusPageIncidentDto = z
  .object({
    data: z.array(StatusPageIncidentDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultStatusPageNotificationDeliveryDto = z
  .object({
    data: z.array(StatusPageNotificationDeliveryDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultStatusPageSubscriberDto = z
  .object({
    data: z.array(StatusPageSubscriberDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultStatusPageTemplateDto = z
  .object({
    data: z.array(StatusPageTemplateDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultTagDto = z
  .object({
    data: z.array(TagDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultTestChannelResult = z
  .object({
    data: z.array(TestChannelResult),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const VoiceLanguageDto = z
  .object({ code: z.string().min(1), label: z.string().min(1) })
  .passthrough();
const TableValueResultVoiceLanguageDto = z
  .object({
    data: z.array(VoiceLanguageDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const WebhookDeliveryDto = z
  .object({
    id: z.string().uuid(),
    endpointId: z.string().uuid(),
    eventId: z.string(),
    eventType: z.string(),
    status: z.string(),
    attemptCount: z.number().int(),
    maxAttempts: z.number().int(),
    responseStatus: z.number().int().nullish(),
    responseLatencyMs: z.number().int().nullish(),
    errorMessage: z.string().nullish(),
    deliveredAt: z.string().datetime({ offset: true }).nullish(),
    failedAt: z.string().datetime({ offset: true }).nullish(),
    nextRetryAt: z.string().datetime({ offset: true }).nullish(),
    createdAt: z.string().datetime({ offset: true }),
  })
  .passthrough();
const TableValueResultWebhookDeliveryDto = z
  .object({
    data: z.array(WebhookDeliveryDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultWebhookEndpointDto = z
  .object({
    data: z.array(WebhookEndpointDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultWebhookInboxDto = z
  .object({
    data: z.array(WebhookInboxDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const TableValueResultWorkspaceDto = z
  .object({
    data: z.array(WorkspaceDto),
    hasNext: z.boolean(),
    hasPrev: z.boolean(),
    totalElements: z.number().int().nullish(),
    totalPages: z.number().int().nullish(),
  })
  .passthrough();
const WaitEmailMessageResponse = z
  .object({ message: EmailMessageDto })
  .passthrough();
const WaitWebhookEventResponse = z.object({ event: WebhookEventDto }).passthrough();
const WebhookEventCatalogEntry = z
  .object({ type: z.string(), surface: z.string(), description: z.string() })
  .passthrough();
const WebhookEventCatalogResponse = z
  .object({ data: z.array(WebhookEventCatalogEntry) })
  .passthrough();

export const schemas = {
  ErrorCategory,
  ErrorEntry,
  ErrorNext,
  ErrorResponse,
  DatadogChannelConfig,
  DiscordChannelConfig,
  EmailChannelConfig,
  GitLabChannelConfig,
  GoogleChatChannelConfig,
  IncidentIoChannelConfig,
  JiraChannelConfig,
  LinearChannelConfig,
  MattermostChannelConfig,
  OpsGenieChannelConfig,
  PagerDutyChannelConfig,
  PhoneCallChannelConfig,
  PushbulletChannelConfig,
  PushoverChannelConfig,
  RootlyChannelConfig,
  SlackChannelConfig,
  SmsChannelConfig,
  SplunkOnCallChannelConfig,
  TeamsChannelConfig,
  TelegramChannelConfig,
  WebhookChannelConfig,
  ZapierChannelConfig,
  CreateAlertChannelRequest,
  UpdateDatadogChannelConfig,
  UpdateDiscordChannelConfig,
  UpdateEmailChannelConfig,
  UpdateGitLabChannelConfig,
  UpdateGoogleChatChannelConfig,
  UpdateIncidentIoChannelConfig,
  UpdateJiraChannelConfig,
  UpdateLinearChannelConfig,
  UpdateMattermostChannelConfig,
  UpdateOpsGenieChannelConfig,
  UpdatePagerDutyChannelConfig,
  UpdatePhoneCallChannelConfig,
  UpdatePushbulletChannelConfig,
  UpdatePushoverChannelConfig,
  UpdateRootlyChannelConfig,
  UpdateSlackChannelConfig,
  UpdateSmsChannelConfig,
  UpdateSplunkOnCallChannelConfig,
  UpdateTeamsChannelConfig,
  UpdateTelegramChannelConfig,
  UpdateWebhookChannelConfig,
  UpdateZapierChannelConfig,
  UpdateAlertChannelRequest,
  SetEnabledRequest,
  TestAlertChannelRequest,
  CreateApiKeyRequest,
  UpdateApiKeyRequest,
  CreateDeviceAuthorizationRequest,
  DeviceTokenRequest,
  CreateBundleRequest,
  CreateDemoBookingRequest,
  AcquireDeployLockRequest,
  WaitEmailMessageRequest,
  CreateEmailDomainRequest,
  UpdateEmailDomainRequest,
  InjectEmailMessageRequest,
  CreateEnvironmentRequest,
  UpdateEnvironmentRequest,
  CreateManualIncidentRequest,
  UpdateIncidentRequest,
  ResolveIncidentRequest,
  AddIncidentUpdateRequest,
  CreateInviteRequest,
  CreateMaintenanceWindowRequest,
  UpdateMaintenanceWindowRequest,
  ChangeRoleRequest,
  ChangeStatusRequest,
  DnsMonitorConfig,
  HeartbeatMonitorConfig,
  HttpMonitorConfig,
  IcmpMonitorConfig,
  McpServerMonitorConfig,
  ScriptMonitorConfig,
  TcpMonitorConfig,
  BodyContainsAssertion,
  DnsExpectedCnameAssertion,
  DnsExpectedIpsAssertion,
  DnsMaxAnswersAssertion,
  DnsMinAnswersAssertion,
  DnsRecordContainsAssertion,
  DnsRecordEqualsAssertion,
  DnsResolvesAssertion,
  DnsResponseTimeAssertion,
  DnsResponseTimeWarnAssertion,
  DnsTtlHighAssertion,
  DnsTtlLowAssertion,
  DnsTxtContainsAssertion,
  HeaderValueAssertion,
  HeartbeatIntervalDriftAssertion,
  HeartbeatMaxIntervalAssertion,
  HeartbeatPayloadContainsAssertion,
  HeartbeatReceivedAssertion,
  IcmpPacketLossAssertion,
  IcmpReachableAssertion,
  IcmpResponseTimeAssertion,
  IcmpResponseTimeWarnAssertion,
  JsonPathAssertion,
  McpConnectsAssertion,
  McpHasCapabilityAssertion,
  McpMinToolsAssertion,
  McpProtocolVersionAssertion,
  McpResponseTimeAssertion,
  McpResponseTimeWarnAssertion,
  McpToolAvailableAssertion,
  McpToolCountChangedAssertion,
  RedirectCountAssertion,
  RedirectTargetAssertion,
  RegexBodyAssertion,
  ResponseSizeAssertion,
  ResponseTimeAssertion,
  ResponseTimeWarnAssertion,
  SslExpiryAssertion,
  StatusCodeAssertion,
  TcpConnectsAssertion,
  TcpResponseTimeAssertion,
  TcpResponseTimeWarnAssertion,
  CreateAssertionRequest,
  BearerAuthConfig,
  BasicAuthConfig,
  HeaderAuthConfig,
  ApiKeyAuthConfig,
  MonitorAuthConfig,
  TriggerRule,
  ConfirmationPolicy,
  RecoveryPolicy,
  UpdateIncidentPolicyRequest,
  NewTagRequest,
  AddMonitorTagsRequest,
  CapturePolicy,
  CodeSource,
  MonitorCodeSpec,
  OwnerDeclaration,
  CreateMonitorRequest,
  UpdateMonitorRequest,
  MonitorOverlayRequest,
  PublishRevisionRequest,
  QuarantineMonitorRequest,
  RestoreMonitorRequest,
  CreateDraftRevisionRequest,
  RunSessionContext,
  CodeTestTargetRequest,
  RollbackRevisionRequest,
  RemapSecretRequest,
  UpsertMonitorSessionRequest,
  RemoveMonitorTagsRequest,
  TakeoverMonitorRequest,
  TestMonitorNotificationsRequest,
  TransferMonitorRequest,
  TriggerRunRequest,
  SetAlertChannelsRequest,
  UpdateAssertionRequest,
  UpdateMonitorAuthRequest,
  SetMonitorAuthRequest,
  BulkMonitorActionRequest,
  MonitorTestRequest,
  ValidateMonitorsRequest,
  MatchRule,
  EscalationStep,
  EscalationChain,
  CreateNotificationPolicyRequest,
  UpdateNotificationPolicyRequest,
  TestNotificationPolicyRequest,
  UpdateOrgDetailsRequest,
  CreateSsoConnectionRequest,
  UpdateSsoConnectionRequest,
  AddSsoCertificateRequest,
  AddSsoDomainRequest,
  SetIdpMetadataRequest,
  CreateOrgSsoRoleMappingRequest,
  UpdateOrgSsoRoleMappingRequest,
  PreviewOrgSsoRoleMappingRequest,
  UpdateOrgSsoSettingsRequest,
  RetryStrategy,
  CreateResourceGroupRequest,
  UpdateResourceGroupRequest,
  AddResourceGroupMemberRequest,
  EvidencePurgeRequest,
  NearestOtherRegion,
  CaptureCompareDto,
  SingleValueResponseCaptureCompareDto,
  ConsoleGroupDto,
  ConsoleLineDto,
  RunConsoleDto,
  SingleValueResponseRunConsoleDto,
  Row,
  CodeSourceWireResponse,
  RevisionLiveStatsDto,
  RevisionReferenceDto,
  RevisionDto,
  PickerItem,
  RunDiffDto,
  SingleValueResponseRunDiffDto,
  CreateSecretRequest,
  UpdateSecretRequest,
  WriteSecretEnvironmentValueRequest,
  CreateSenderDomainRequest,
  UpdateServiceSubscriptionRequest,
  UpdateAlertSensitivityRequest,
  ServiceSubscribeRequest,
  CreateStatusPageGroupRequest,
  UpdateStatusPageGroupRequest,
  SetStatusPageGroupDefaultPageRequest,
  AddCustomDomainRequest,
  AddStatusPageGroupMemberRequest,
  UpdateStatusPageGroupMemberRequest,
  ReorderStatusPageGroupMembersRequest,
  StatusPageBranding,
  StatusPageEmailSenderRequest,
  CreateStatusPageRequest,
  UpdateStatusPageRequest,
  UpdateStatusPageAccessPolicyRequest,
  CreateStatusPageAudienceRequest,
  UpdateStatusPageAudienceRequest,
  CreateStatusPageComponentRequest,
  UpdateStatusPageComponentRequest,
  SetStatusPageAudiencesRequest,
  SetStatusPageComponentOverrideRequest,
  ComponentPosition,
  ReorderComponentsRequest,
  BulkDeactivateEndUsersRequest,
  BulkSignOutEndUsersRequest,
  InviteStatusPageEndUsersRequest,
  StreamingResponseBody,
  CreateStatusPageComponentGroupRequest,
  UpdateStatusPageComponentGroupRequest,
  AffectedComponent,
  CreateStatusPageIncidentRequest,
  UpdateStatusPageIncidentRequest,
  PublishStatusPageIncidentRequest,
  CreateStatusPageIncidentUpdateRequest,
  UpdateStatusPageIncidentUpdateRequest,
  PageSection,
  GroupComponentOrder,
  ReorderPageLayoutRequest,
  CreateStatusPageMaintenanceRequest,
  AdminAddSubscriberRequest,
  UpdateSubscriberRequest,
  BulkDeleteSubscribersRequest,
  BulkUpdateSubscriberScopeRequest,
  ImportSubscriberRow,
  ImportSubscribersRequest,
  StatusPageTemplateComponent,
  StatusPageTemplateStage,
  StatusPageTemplateRequest,
  RenderStatusPageTemplateRequest,
  CreateTagRequest,
  UpdateTagRequest,
  InboundWebhookHttpResponsePatch,
  CreateWebhookInboxRequest,
  UpdateWebhookInboxRequest,
  WaitHttpMatchers,
  WaitWebhookEventRequest,
  CreateWebhookEndpointRequest,
  UpdateWebhookEndpointRequest,
  TestWebhookEndpointRequest,
  CreateWorkspaceRequest,
  UpdateWorkspaceRequest,
  UpdateWorkspaceRuntimeRequest,
  AlertDeliveryDto,
  NotificationDispatchDto,
  SkippedDispatch,
  AcknowledgeAllIncidentsResponse,
  UserDto,
  ActorDisplayDto,
  AlertChannelDisplayConfig,
  AlertChannelDto,
  ApiKeyCreateResponse,
  ApiKeyDto,
  ArtifactDownloadDto,
  TraceNearbyAction,
  TraceEntryPoint,
  ArtifactTraceMeta,
  ArtifactViewport,
  AssertionResultDto,
  AssertionTestResultDto,
  MemberRoleChangedMetadata,
  EvidencePurgedMetadata,
  MonitorOwnershipMetadata,
  AuditMetadata,
  MonitorFieldChange,
  AuditEventDto,
  KeyInfo,
  OrgInfo,
  EntitlementDto,
  PlanInfo,
  RateLimitInfo,
  AuthMeResponse,
  IncidentRef,
  ComponentUptimeDayDto,
  BatchComponentUptimeDto,
  BindingVersionSnapshot,
  BrowserCapabilityEnvelope,
  Bucket,
  FailureDetail,
  BulkMonitorActionResult,
  Finding,
  BundleCheckResultDto,
  BundleDto,
  CategoryDto,
  ChartBucketDto,
  TlsInfoDto,
  TimingPhasesDto,
  Http,
  Tcp,
  Icmp,
  Dns,
  McpServer,
  CodeCheckStep,
  Code,
  CheckTypeDetailsDto,
  CheckResultDetailsDto,
  CheckResultDto,
  RuleEvaluationDto,
  StateTransitionDetails,
  IncidentStateTransitionDto,
  PolicySnapshotDto,
  CheckTraceDto,
  ComponentImpact,
  ComponentSample,
  ComponentsSummaryDto,
  ComponentStatusDto,
  ComponentTransitionEventDto,
  ComponentUptimeSummaryDto,
  CreateDraftRevisionResponse,
  CreditTier,
  CreditPolicy,
  CursorPageCheckResultDto,
  InboundOtpCode,
  InboundEmailLink,
  InboundEmailAttachment,
  EmailMessageDto,
  CursorPageEmailMessageDto,
  IncidentActivityPayloadDto,
  IncidentActivityEventDto,
  CursorPageIncidentActivityEventDto,
  MonitorHistoryEntryDto,
  CursorPageMonitorHistoryEntryDto,
  CursorPageNotificationDispatchDto,
  CapturePolicyWireResponse,
  RunEvidenceDto,
  RunTabCountsDto,
  RunLiveDto,
  RunAttemptDto,
  RuntimeRegionAvailability,
  RuntimeProfileDto,
  HarnessReleaseDto,
  RunExecutionDto,
  RunExecutionAttemptDto,
  RunSessionContextWireResponse,
  RunFailureDto,
  RunDto,
  CursorPageRunDto,
  DnsMonitorConfigWireResponse,
  HeartbeatMonitorConfigWireResponse,
  HttpMonitorConfigWireResponse,
  IcmpMonitorConfigWireResponse,
  McpServerMonitorConfigWireResponse,
  ScriptMonitorConfigWireResponse,
  TcpMonitorConfigWireResponse,
  BodyContainsAssertionWireResponse,
  DnsExpectedCnameAssertionWireResponse,
  DnsExpectedIpsAssertionWireResponse,
  DnsMaxAnswersAssertionWireResponse,
  DnsMinAnswersAssertionWireResponse,
  DnsRecordContainsAssertionWireResponse,
  DnsRecordEqualsAssertionWireResponse,
  DnsResolvesAssertionWireResponse,
  DnsResponseTimeAssertionWireResponse,
  DnsResponseTimeWarnAssertionWireResponse,
  DnsTtlHighAssertionWireResponse,
  DnsTtlLowAssertionWireResponse,
  DnsTxtContainsAssertionWireResponse,
  HeaderValueAssertionWireResponse,
  HeartbeatIntervalDriftAssertionWireResponse,
  HeartbeatMaxIntervalAssertionWireResponse,
  HeartbeatPayloadContainsAssertionWireResponse,
  HeartbeatReceivedAssertionWireResponse,
  IcmpPacketLossAssertionWireResponse,
  IcmpReachableAssertionWireResponse,
  IcmpResponseTimeAssertionWireResponse,
  IcmpResponseTimeWarnAssertionWireResponse,
  JsonPathAssertionWireResponse,
  McpConnectsAssertionWireResponse,
  McpHasCapabilityAssertionWireResponse,
  McpMinToolsAssertionWireResponse,
  McpProtocolVersionAssertionWireResponse,
  McpResponseTimeAssertionWireResponse,
  McpResponseTimeWarnAssertionWireResponse,
  McpToolAvailableAssertionWireResponse,
  McpToolCountChangedAssertionWireResponse,
  RedirectCountAssertionWireResponse,
  RedirectTargetAssertionWireResponse,
  RegexBodyAssertionWireResponse,
  ResponseSizeAssertionWireResponse,
  ResponseTimeAssertionWireResponse,
  ResponseTimeWarnAssertionWireResponse,
  SslExpiryAssertionWireResponse,
  StatusCodeAssertionWireResponse,
  TcpConnectsAssertionWireResponse,
  TcpResponseTimeAssertionWireResponse,
  TcpResponseTimeWarnAssertionWireResponse,
  MonitorAssertionDto,
  TagDto,
  Summary,
  BearerAuthConfigWireResponse,
  BasicAuthConfigWireResponse,
  HeaderAuthConfigWireResponse,
  ApiKeyAuthConfigWireResponse,
  MonitorAuthConfigWireResponse,
  TriggerRuleWireResponse,
  ConfirmationPolicyWireResponse,
  RecoveryPolicyWireResponse,
  IncidentPolicyDto,
  StatusPageBoundComponentDto,
  MonitorCappedDto,
  MonitorOwnerDto,
  MonitorRegionHealthDto,
  MonitorUsageProjectionDto,
  IncidentFailingMemberSnapshotDto,
  IncidentDto,
  Flakiness,
  StatusPageBrandingWireResponse,
  StatusPageOpenIncidentSummaryDto,
  StatusPageEmailSenderDto,
  StatusPageDto,
  StatusPageBindingSnapshot,
  RestorableBinding,
  MonitorTriageDto,
  MonitorDto,
  RunRevisionMarkerDto,
  CursorPageRunRevisionMarkerDto,
  RunSkippedEntryDto,
  CursorPageRunSkippedEntryDto,
  ServiceCatalogDto,
  CursorPageServiceCatalogDto,
  ServicePollResultDto,
  CursorPageServicePollResultDto,
  IncidentEventDto,
  MaintenanceEventDto,
  OrgIncidentAnnotationDto,
  StatusEventDto,
  CursorPageStatusEventDto,
  StatusPageAccessEventDto,
  CursorPageStatusPageAccessEventDto,
  WebhookEventDto,
  CursorPageWebhookEventDto,
  MonitorsSummaryDto,
  IncidentsSummaryDto,
  DashboardOverviewDto,
  DayIncident,
  DefinitionDto,
  EnvironmentDto,
  LinkedIncidentDto,
  DefinitionHeadDto,
  DefinitionDetailDto,
  DeleteChannelResult,
  DeliveryAttemptDto,
  Slot,
  DemoAvailabilityDto,
  DemoBookingDto,
  DemoBookingRecoveryDto,
  DeployLockDto,
  DeviceAuthorizationDto,
  DeviceTokenDto,
  EmailDnsRecordDto,
  EmailDomainActivityBucketDto,
  EmailDomainActivityDto,
  EmailDomainDto,
  EmailMessageSourceDto,
  EntitlementResponse,
  GlobalStatusSummaryDto,
  HeartbeatPingResponse,
  InboundWebhookHttpResponse,
  IncidentUpdateDto,
  LinkedStatusPageIncidentDto,
  IncidentTriggerDto,
  IncidentDetailDto,
  IncidentTimelineDto,
  InjectEmailMessageResponse,
  IntegrationFieldDto,
  IntegrationConfigSchemaDto,
  IntegrationDto,
  InviteDto,
  Item,
  MaintenanceComponentRef,
  MaintenanceUpdateDto,
  MaintenanceWindowDto,
  MemberDto,
  Meter,
  MonitorAuthDto,
  MonitorHistoryTickDto,
  MonitorDisplayTickDto,
  MonitorBatchHistoryItemDto,
  MonitorBatchHistoryDto,
  RegionStatusDto,
  ResultSummaryDto,
  MonitorBatchSummaryItemDto,
  MonitorBatchSummaryDto,
  MonitorDriftCodeDto,
  MonitorDriftFieldDto,
  MonitorDriftSettingDto,
  MonitorDriftDto,
  MonitorFacetValueDto,
  MonitorFacetDto,
  MonitorListGroupDto,
  MonitorFleetSummaryDto,
  MonitorSourceSummaryDto,
  MonitorListFacetsDto,
  MonitorReference,
  Region,
  MonitorRegionalHealthDto,
  MonitorRunDurationMetricDto,
  MonitorRunDurationBatchDto,
  MonitorRunDurationSummaryDto,
  Point,
  MonitorRunSeriesDto,
  MonitorScheduleDto,
  SecretValueStampDto,
  SecretDto,
  SecretRequestDto,
  MonitorSecretRequestsDto,
  MonitorSessionDto,
  MonitorSettingsPreviewDto,
  MonitorTestResultDto,
  MonitorUsage,
  MonitorValidationFindingDto,
  MonitorValidationProjectionDto,
  MonitorValidationResultDto,
  MonitorVersionDto,
  MonthlyUptimeBucketDto,
  NetworkTimingDto,
  NetworkRowDto,
  NoSlaContext,
  NotificationDto,
  MatchRuleWireResponse,
  EscalationStepWireResponse,
  EscalationChainWireResponse,
  NotificationPolicyWindowStatsDto,
  NotificationPolicyDto,
  OfficialSla,
  OrganizationDto,
  OrgSsoRoleMappingDto,
  OrgSsoRoleMappingPreviewDto,
  OrgSsoSettingsDto,
  OverviewStepCellDto,
  OverviewStepDto,
  OverviewStepsDto,
  PollChartBucketDto,
  PricingTier,
  RegionBucketDto,
  RegionDto,
  RegionSeriesDto,
  RegionResultSeriesDto,
  RelatedIncidentsResponse,
  ResourceGroupDeleteBlockerDto,
  RetryStrategyWireResponse,
  ResourceGroupHealthDto,
  ResourceGroupMemberIncidentMarkDto,
  ResourceGroupMemberDto,
  ResourceGroupDto,
  RevisionDiffHunkDto,
  RevisionDiffDto,
  RevisionFilesDto,
  RollbackPreviewDto,
  RunArtifactDto,
  RunStepDto,
  RunCaseDto,
  RunEventDto,
  RunOutcomeCountDto,
  Value,
  RunFacetDto,
  RunHistogramBucketDto,
  RunMetricsSummaryDto,
  RunMonitorStripDto,
  RunnerLogLiveEvent,
  RunnerRegionStatusDto,
  RunnerRegionStatusesDto,
  RunNetworkDto,
  RunTraceSummaryDto,
  ScheduledMaintenanceDto,
  SecretAuditDto,
  SecretUsageDto,
  SenderDomainDto,
  SeoMetadataDto,
  ServiceBreakdown,
  ServiceComponentDto,
  ServiceDayDetailDto,
  ServiceStatusDto,
  ServiceIncidentDto,
  SourceUrls,
  SlaDataDto,
  ServiceDetailDto,
  ServiceIncidentUpdateDto,
  ServiceIncidentDetailDto,
  ServiceLiveStatusDto,
  ServicePollSummaryDto,
  ServiceSubscriptionDto,
  UptimeBucketDto,
  ServiceUptimeResponse,
  SignedDownload,
  SingleValueResponseAcknowledgeAllIncidentsResponse,
  SingleValueResponseAlertChannelDto,
  SingleValueResponseAlertDeliveryDto,
  SingleValueResponseApiKeyCreateResponse,
  SingleValueResponseApiKeyDto,
  SingleValueResponseArtifactDownloadDto,
  SingleValueResponseAuthMeResponse,
  SingleValueResponseBatchComponentUptimeDto,
  SingleValueResponseBulkMonitorActionResult,
  SingleValueResponseBundleCheckResultDto,
  SingleValueResponseBundleDto,
  SingleValueResponseCheckTraceDto,
  SingleValueResponseCreateDraftRevisionResponse,
  SingleValueResponseDashboardOverviewDto,
  SingleValueResponseDefinitionDetailDto,
  SingleValueResponseDefinitionHeadDto,
  SingleValueResponseDeployLockDto,
  SingleValueResponseDeviceAuthorizationDto,
  SingleValueResponseDeviceTokenDto,
  SingleValueResponseEmailDomainDto,
  SingleValueResponseEmailMessageDto,
  SingleValueResponseEmailMessageSourceDto,
  SingleValueResponseEntitlementResponse,
  SingleValueResponseEnvironmentDto,
  SingleValueResponseGlobalStatusSummaryDto,
  SingleValueResponseIncidentDetailDto,
  SingleValueResponseIncidentPolicyDto,
  SingleValueResponseIncidentTimelineDto,
  SingleValueResponseIncidentTriggerDto,
  SingleValueResponseInjectEmailMessageResponse,
  SingleValueResponseInviteDto,
  SingleValueResponseListEmailDomainActivityDto,
  SingleValueResponseListRegionDto,
  SingleValueResponseListUUID,
  WebhookInboxActivityBucketDto,
  WebhookInboxActivityDto,
  SingleValueResponseListWebhookInboxActivityDto,
  SingleValueResponseLong,
  SingleValueResponseMaintenanceWindowDto,
  SingleValueResponseMonitorAssertionDto,
  SingleValueResponseMonitorAuthDto,
  SingleValueResponseMonitorBatchHistoryDto,
  SingleValueResponseMonitorBatchSummaryDto,
  SingleValueResponseMonitorDriftDto,
  SingleValueResponseMonitorDto,
  SingleValueResponseMonitorFleetSummaryDto,
  SingleValueResponseMonitorListFacetsDto,
  SingleValueResponseMonitorRegionalHealthDto,
  SingleValueResponseMonitorRunDurationBatchDto,
  SingleValueResponseMonitorRunDurationSummaryDto,
  SingleValueResponseMonitorRunSeriesDto,
  SingleValueResponseMonitorScheduleDto,
  SingleValueResponseMonitorSecretRequestsDto,
  SingleValueResponseMonitorSessionDto,
  SingleValueResponseMonitorSettingsPreviewDto,
  SingleValueResponseMonitorTestResultDto,
  SingleValueResponseMonitorUsageProjectionDto,
  SingleValueResponseMonitorValidationResultDto,
  SingleValueResponseMonitorVersionDto,
  SingleValueResponseNetworkRowDto,
  SingleValueResponseNotificationDispatchDto,
  SingleValueResponseNotificationPolicyDto,
  SingleValueResponseOrganizationDto,
  SingleValueResponseOrgSsoRoleMappingDto,
  SingleValueResponseOrgSsoRoleMappingPreviewDto,
  SingleValueResponseOrgSsoSettingsDto,
  SingleValueResponseOverviewStepsDto,
  SingleValueResponsePolicySnapshotDto,
  SingleValueResponseRegionResultSeriesDto,
  SingleValueResponseResourceGroupDto,
  SingleValueResponseResourceGroupHealthDto,
  SingleValueResponseResourceGroupMemberDto,
  SingleValueResponseResultSummaryDto,
  SingleValueResponseRevisionDiffDto,
  SingleValueResponseRevisionDto,
  SingleValueResponseRevisionFilesDto,
  SingleValueResponseRollbackPreviewDto,
  SingleValueResponseRunDto,
  SingleValueResponseRunMetricsSummaryDto,
  SingleValueResponseRunMonitorStripDto,
  SingleValueResponseRunnerRegionStatusesDto,
  SingleValueResponseRuntimeProfileDto,
  SingleValueResponseRunTraceSummaryDto,
  SingleValueResponseSecretAuditDto,
  SingleValueResponseSecretDto,
  SingleValueResponseSecretUsageDto,
  SingleValueResponseSenderDomainDto,
  SingleValueResponseServiceDayDetailDto,
  SingleValueResponseServiceDetailDto,
  SingleValueResponseServiceIncidentDetailDto,
  SingleValueResponseServiceLiveStatusDto,
  SingleValueResponseServicePollSummaryDto,
  SingleValueResponseServiceSubscriptionDto,
  SingleValueResponseServiceUptimeResponse,
  SingleValueResponseSignedDownload,
  SsoCertificateDto,
  SingleValueResponseSsoCertificateDto,
  SsoDomainDto,
  SsoConnectionDto,
  SingleValueResponseSsoConnectionDto,
  SsoConnectionTestDto,
  SingleValueResponseSsoConnectionTestDto,
  SingleValueResponseSsoDomainDto,
  StaffSessionsRevokedDto,
  SingleValueResponseStaffSessionsRevokedDto,
  StatusPageAccessPolicyDto,
  SingleValueResponseStatusPageAccessPolicyDto,
  StatusPageAudienceDeletePreviewDto,
  SingleValueResponseStatusPageAudienceDeletePreviewDto,
  StatusPageAudienceDto,
  SingleValueResponseStatusPageAudienceDto,
  StatusPageComponentDto,
  SingleValueResponseStatusPageComponentDto,
  StatusPageComponentGroupDto,
  SingleValueResponseStatusPageComponentGroupDto,
  StatusPageCustomDomainDto,
  SingleValueResponseStatusPageCustomDomainDto,
  SingleValueResponseStatusPageDto,
  StatusPageEndUserBulkDeactivationDto,
  SingleValueResponseStatusPageEndUserBulkDeactivationDto,
  StatusPageEndUserBulkSignOutDto,
  SingleValueResponseStatusPageEndUserBulkSignOutDto,
  StatusPageEndUserDto,
  SingleValueResponseStatusPageEndUserDto,
  StatusPageEndUserInviteDto,
  SingleValueResponseStatusPageEndUserInviteDto,
  StatusPageEndUserInviteSkipDto,
  StatusPageEndUserInviteResultDto,
  SingleValueResponseStatusPageEndUserInviteResultDto,
  StatusPageEndUserStatsDto,
  SingleValueResponseStatusPageEndUserStatsDto,
  StatusPageGroupMemberDto,
  StatusPageGroupDto,
  SingleValueResponseStatusPageGroupDto,
  StatusPageIncidentComponentDto,
  StatusPageIncidentUpdateDto,
  StatusPageIncidentDto,
  SingleValueResponseStatusPageIncidentDto,
  SingleValueResponseStatusPageIncidentUpdateDto,
  StatusPageMeasuredUptimeDayDto,
  StatusPageMeasuredComponentUptimeDto,
  SingleValueResponseStatusPageMeasuredComponentUptimeDto,
  StatusPageMonthlyUptimeDto,
  SingleValueResponseStatusPageMonthlyUptimeDto,
  StatusPageNotificationDeliveryDto,
  SingleValueResponseStatusPageNotificationDeliveryDto,
  StatusPageReportGroupDto,
  StatusPageReportComponentDto,
  StatusPageReportIncidentDto,
  StatusPageReportDto,
  SingleValueResponseStatusPageReportDto,
  StatusPageSenderTestDto,
  SingleValueResponseStatusPageSenderTestDto,
  StatusPageSubscriberBulkResultDto,
  SingleValueResponseStatusPageSubscriberBulkResultDto,
  StatusPageSubscriberDto,
  SingleValueResponseStatusPageSubscriberDto,
  StatusPageSubscriberImportErrorDto,
  StatusPageSubscriberImportResultDto,
  SingleValueResponseStatusPageSubscriberImportResultDto,
  StatusPageTemplateComponentWireResponse,
  StatusPageTemplateStageWireResponse,
  StatusPageTemplateDto,
  SingleValueResponseStatusPageTemplateDto,
  StatusPageTemplateRenderDto,
  SingleValueResponseStatusPageTemplateRenderDto,
  StatusPageVisibilityChangePreviewDto,
  SingleValueResponseStatusPageVisibilityChangePreviewDto,
  SingleValueResponseString,
  SyntheticsFamilyMetricsDto,
  SingleValueResponseSyntheticsFamilyMetricsDto,
  SyntheticsUsagePeriodDto,
  SingleValueResponseSyntheticsUsagePeriodDto,
  SingleValueResponseTagDto,
  TestChannelResult,
  SingleValueResponseTestChannelResult,
  TestMatchResult,
  SingleValueResponseTestMatchResult,
  TriggerRunRef,
  TriggerRunsResponse,
  SingleValueResponseTriggerRunsResponse,
  UptimeDto,
  SingleValueResponseUptimeDto,
  WebhookEndpointDto,
  SingleValueResponseWebhookEndpointDto,
  SingleValueResponseWebhookEventDto,
  WebhookInboxDto,
  SingleValueResponseWebhookInboxDto,
  WebhookSigningSecretDto,
  SingleValueResponseWebhookSigningSecretDto,
  WebhookTestResult,
  SingleValueResponseWebhookTestResult,
  WorkspaceDto,
  SingleValueResponseWorkspaceDto,
  TableValueResultAlertChannelDto,
  TableValueResultAlertDeliveryDto,
  TableValueResultApiKeyDto,
  TableValueResultAuditEventDto,
  TableValueResultCategoryDto,
  TableValueResultComponentUptimeDayDto,
  TableValueResultDefinitionDto,
  TableValueResultDeliveryAttemptDto,
  TableValueResultEmailDomainDto,
  TableValueResultEnvironmentDto,
  TableValueResultInboundEmailLink,
  TableValueResultInboundOtpCode,
  TableValueResultIncidentDto,
  TableValueResultIncidentStateTransitionDto,
  TableValueResultIntegrationDto,
  TableValueResultInviteDto,
  TableValueResultMaintenanceWindowDto,
  TableValueResultMemberDto,
  TableValueResultMonitorDto,
  TableValueResultMonitorSessionDto,
  TableValueResultMonitorVersionDto,
  TableValueResultNotificationDispatchDto,
  TableValueResultNotificationDto,
  TableValueResultNotificationPolicyDto,
  TableValueResultOrgSsoRoleMappingDto,
  TableValueResultResourceGroupDto,
  TableValueResultRevisionDto,
  TableValueResultRuleEvaluationDto,
  TableValueResultRunArtifactDto,
  TableValueResultRunCaseDto,
  TableValueResultRuntimeProfileDto,
  TableValueResultScheduledMaintenanceDto,
  TableValueResultSecretDto,
  TableValueResultSenderDomainDto,
  TableValueResultServiceComponentDto,
  TableValueResultServiceIncidentDto,
  TableValueResultServiceSubscriptionDto,
  TableValueResultSsoConnectionDto,
  TableValueResultStatusPageAudienceDto,
  TableValueResultStatusPageComponentDto,
  TableValueResultStatusPageComponentGroupDto,
  TableValueResultStatusPageCustomDomainDto,
  TableValueResultStatusPageDto,
  TableValueResultStatusPageEndUserDto,
  TableValueResultStatusPageEndUserInviteDto,
  TableValueResultStatusPageGroupDto,
  TableValueResultStatusPageIncidentDto,
  TableValueResultStatusPageNotificationDeliveryDto,
  TableValueResultStatusPageSubscriberDto,
  TableValueResultStatusPageTemplateDto,
  TableValueResultTagDto,
  TableValueResultTestChannelResult,
  VoiceLanguageDto,
  TableValueResultVoiceLanguageDto,
  WebhookDeliveryDto,
  TableValueResultWebhookDeliveryDto,
  TableValueResultWebhookEndpointDto,
  TableValueResultWebhookInboxDto,
  TableValueResultWorkspaceDto,
  WaitEmailMessageResponse,
  WaitWebhookEventResponse,
  WebhookEventCatalogEntry,
  WebhookEventCatalogResponse,
};

