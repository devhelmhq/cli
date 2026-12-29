# status-pages — field reference

> Auto-generated from the DevHelm OpenAPI spec. Do not edit by hand.
> Regenerate with `node scripts/generate-skill-references.mjs`.

## `CreateStatusPageRequest`

| Field | Type | Required | Nullable | Description |
|---|---|---|---|---|
| `name` | string | ✓ |  | Human-readable name for this status page |
| `slug` | string | ✓ |  | URL slug (lowercase, hyphens, globally unique) |
| `description` | string |  | ✓ | Optional description shown below the page header |
| `branding` | any |  | ✓ |  |
| `visibility` | "PUBLIC" \| "PASSWORD" \| "IP_RESTRICTED" \| "LOGIN_REQUIRED" |  | ✓ | Page visibility: PUBLIC, PASSWORD, or IP_RESTRICTED (default: PUBLIC) |
| `enabled` | boolean |  | ✓ | Whether the page is enabled (default: true) |
| `incidentMode` | "MANUAL" \| "REVIEW" \| "AUTOMATIC" |  | ✓ | Incident mode: MANUAL, REVIEW, or AUTOMATIC (default: AUTOMATIC) |
| `managedBy` | "DASHBOARD" \| "CLI" \| "TERRAFORM" \| "MCP" \| "API" \| "GIT" |  | ✓ | Source creating this page: DASHBOARD, GIT, TERRAFORM, MCP or API (CLI = GIT until 2027-01-31). Defaults to API when omitted. |
| `unresolvedReminderMinutes` | integer (int32) |  | ✓ | Minutes without an update before the team is reminded (15–1440), 0 turns off (default: 60) |
| `emailSender` | any |  | ✓ |  |

## `UpdateStatusPageRequest`

| Field | Type | Required | Nullable | Description |
|---|---|---|---|---|
| `name` | string |  | ✓ | New name; null preserves current |
| `description` | string |  | ✓ | New description; null preserves current, empty string clears |
| `branding` | any |  | ✓ |  |
| `visibility` | "PUBLIC" \| "PASSWORD" \| "IP_RESTRICTED" \| "LOGIN_REQUIRED" |  | ✓ | Page visibility; null preserves current |
| `emailSignIn` | "PASSWORD" \| "MAGIC_LINK" |  | ✓ | Email sign-in method besides SSO: PASSWORD or MAGIC_LINK; null preserves current |
| `clearEmailSignIn` | boolean |  | ✓ | Set to true to turn email sign-in off |
| `enabled` | boolean |  | ✓ | Whether the page is enabled; null preserves current |
| `incidentMode` | "MANUAL" \| "REVIEW" \| "AUTOMATIC" |  | ✓ | Incident mode: MANUAL, REVIEW, or AUTOMATIC; null preserves current |
| `managedBy` | "DASHBOARD" \| "CLI" \| "TERRAFORM" \| "MCP" \| "API" \| "GIT" |  | ✓ | New attribution source: DASHBOARD, GIT, TERRAFORM, MCP or API (CLI = GIT until 2027-01-31); null preserves current value. |
| `subscriberChannels` | "EMAIL" \| "SMS" \| "WEBHOOK" \| "TEAMS"[] |  | ✓ | Channels visitors can subscribe with (EMAIL, TEAMS, WEBHOOK); null preserves current |
| `confirmPublic` | boolean |  | ✓ | Confirms making a sign-in page public, which signs out its viewers |
| `confirmConvertSubscribers` | boolean |  | ✓ | Confirms making a page private converts its email subscribers to invited end users |
| `unresolvedReminderMinutes` | integer (int32) |  | ✓ | Minutes without an update before the team is reminded (15–1440), 0 turns off; null preserves current |
| `emailSender` | any |  | ✓ |  |
| `ssoRoutingMode` | "EMAIL_DOMAIN" \| "BUTTONS" |  | ✓ | How sign-in reaches SSO connections: EMAIL_DOMAIN or BUTTONS; null preserves current |

## `StatusPageDto` (response shape)

| Field | Type | Required | Nullable | Description |
|---|---|---|---|---|
| `id` | string (uuid) | ✓ |  |  |
| `organizationId` | integer (int32) | ✓ |  |  |
| `workspaceId` | integer (int32) | ✓ |  |  |
| `name` | string | ✓ |  |  |
| `slug` | string | ✓ |  |  |
| `description` | string |  | ✓ |  |
| `branding` | StatusPageBranding | ✓ |  |  |
| `visibility` | string | ✓ |  |  |
| `enabled` | boolean | ✓ |  |  |
| `emailSignIn` | string |  | ✓ | Email sign-in method besides SSO: PASSWORD or MAGIC_LINK; null when off |
| `ssoRoutingMode` | string |  | ✓ | How sign-in reaches SSO connections: EMAIL_DOMAIN or BUTTONS |
| `incidentMode` | string | ✓ |  |  |
| `componentCount` | integer (int32) |  | ✓ |  |
| `subscriberCount` | integer (int64) |  | ✓ |  |
| `overallStatus` | string |  | ✓ |  |
| `notMonitored` | boolean |  | ✓ | True when every component counted in the overall status is not monitored; absent otherwise |
| `openIncident` | any |  | ✓ |  |
| `managedBy` | string |  | ✓ | Source that created/owns this status page: DASHBOARD, GIT, TERRAFORM, MCP or API. Null on pages created before this attribution column existed. |
| `subscriberChannels` | string[] | ✓ |  | Channels visitors can subscribe with on the public page (EMAIL, TEAMS, WEBHOOK) |
| `unresolvedReminderMinutes` | integer (int32) |  | ✓ | Minutes without an update before the team is reminded; null when reminders are off |
| `emailSender` | StatusPageEmailSenderDto | ✓ |  |  |
| `searchIndexingAllowed` | boolean |  | ✓ | Whether the page may appear in search; false keeps it hidden whatever noIndex is |
| `createdAt` | string (date-time) | ✓ |  |  |
| `updatedAt` | string (date-time) | ✓ |  |  |

