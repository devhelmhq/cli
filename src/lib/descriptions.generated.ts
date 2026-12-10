// Auto-generated from OpenAPI spec — do not edit manually.
// Regenerate with: node scripts/extract-descriptions.mjs

export const fieldDescriptions: Record<string, Record<string, string>> = 
{
  "CreateMonitorRequest": {
    "name": "Human-readable name for this monitor",
    "type": "Monitor protocol type",
    "frequencySeconds": "Check frequency in seconds; minimum depends on plan (default: plan minimum)",
    "enabled": "Whether the monitor is active (default: true)",
    "regions": "Probe regions to run checks from. Allowed values are deployment-dependent. Production: us-east, us-west, eu-west, ap-south",
    "managedBy": "Source that created this monitor: DASHBOARD, GIT, TERRAFORM, MCP or API (CLI = GIT until 2027-01-31). Defaults to API",
    "ownerEnforced": "Only the managedBy tool may change configuration (default: false)",
    "ownerProject": "Project the owning tool declares for this monitor, e.g. acme/web",
    "environmentId": "Environment to associate with this monitor. Required for browser and multi-step monitors",
    "assertions": "Assertions to evaluate against each check result",
    "alertChannelIds": "Alert channels to notify when this monitor triggers",
    "fastRetryMaxAttempts": "Fast-retry attempts after failure. Null or 0 disables",
    "runParallel": "When multiple locations are set, run all of them each interval (default: true). false rotates one location per interval",
    "definitionId": "Existing definition to reuse for a sibling monitor",
    "secretKeys": "Secret keys to attach; null starts with the scanned set"
  },
  "UpdateMonitorRequest": {
    "name": "New monitor name. Null preserves current",
    "frequencySeconds": "Check frequency in seconds; minimum depends on plan. Null preserves current",
    "enabled": "Enable or disable the monitor (pause or resume). Null preserves current",
    "regions": "New probe regions. Null preserves current. Allowed values are deployment-dependent",
    "managedBy": "New ownership source for probe monitors. Null preserves current. Code monitors use takeover",
    "ownerEnforced": "Only the managedBy tool may change configuration. Null preserves current",
    "ownerProject": "Project the owning tool declares; null preserves current",
    "environmentId": "New environment; null preserves current",
    "clearEnvironmentId": "Set to true to remove the environment association",
    "assertions": "Replace all assertions. Null preserves current",
    "clearAuth": "Set to true to remove authentication",
    "alertChannelIds": "Replace alert channel list. Null preserves current",
    "fastRetryMaxAttempts": "Fast-retry attempts after failure. Null preserves current. 0 disables",
    "runParallel": "Run every location each interval; false rotates one. Null preserves current",
    "acknowledgeRollback": "Rolled-back digest this code publish re-applies on purpose",
    "status": "Not writable; use pause or resume",
    "expectedUpdatedAt": "Last updatedAt this edit was based on; null skips the check",
    "secretKeys": "Replace attached secret keys; null preserves current"
  },
  "CreateManualIncidentRequest": {
    "title": "Short summary of the incident",
    "severity": "Incident severity: DOWN, DEGRADED, or MAINTENANCE",
    "monitorId": "Monitor to associate with this incident",
    "body": "Detailed description or context for the incident",
    "serviceId": "Vendor service to link; optional for Dependencies create CTA",
    "serviceIncidentId": "Vendor incident to link; idempotent if an active org incident already links it"
  },
  "CreateAlertChannelRequest": {
    "name": "Human-readable name for this alert channel",
    "managedBy": "Source creating this channel: DASHBOARD, GIT, TERRAFORM, MCP or API (CLI = GIT until 2027-01-31). Defaults to API when omitted.",
    "enabled": "Whether this channel is enabled and receives alerts (default: true)"
  },
  "UpdateAlertChannelRequest": {
    "name": "New channel name (full replacement, not partial update)",
    "managedBy": "New attribution source: DASHBOARD, GIT, TERRAFORM, MCP or API (CLI = GIT until 2027-01-31); null preserves current value.",
    "enabled": "Whether this channel is enabled (default: true); null preserves current value"
  },
  "CreateNotificationPolicyRequest": {
    "name": "Human-readable name for this policy",
    "description": "Optional note; omit or null when unused",
    "matchRules": "Match rules to evaluate (all must pass; omit or empty for catch-all)",
    "enabled": "Whether this policy is enabled (default true)",
    "priority": "Evaluation priority; higher value = evaluated first (default 0)"
  },
  "UpdateNotificationPolicyRequest": {
    "name": "Human-readable name for this policy; null preserves current",
    "description": "New note; null preserves current, empty string clears",
    "matchRules": "Match rules to evaluate (all must pass; omit or empty for catch-all)",
    "enabled": "Whether this policy is enabled; null preserves current",
    "priority": "Evaluation priority; higher value = evaluated first; null preserves current"
  },
  "CreateEnvironmentRequest": {
    "name": "Human-readable environment name",
    "slug": "URL-safe identifier (lowercase alphanumeric, hyphens, underscores)",
    "variables": "Initial key-value variable pairs for this environment",
    "isDefault": "Whether this is the default environment for new monitors (default: false)"
  },
  "UpdateEnvironmentRequest": {
    "name": "New environment name; null preserves current",
    "variables": "Replace all variables; null preserves current",
    "isDefault": "Whether this is the default environment; null preserves current"
  },
  "CreateSecretRequest": {
    "key": "Unique secret key within the workspace (max 255 chars)",
    "value": "Secret value, stored encrypted (max 32KB)",
    "environmentId": "Environment to receive this value when creating the secret"
  },
  "UpdateSecretRequest": {
    "value": "New secret value, stored encrypted (max 32KB)"
  },
  "CreateTagRequest": {
    "name": "Tag name, unique within the org",
    "color": "Hex color code (defaults to #6B7280 if omitted)"
  },
  "UpdateTagRequest": {
    "name": "New tag name",
    "color": "New hex color code"
  },
  "CreateResourceGroupRequest": {
    "name": "Human-readable name for this group",
    "description": "Optional description (max 500)",
    "alertPolicyId": "Notification policy that runs for this group's incidents",
    "alertChannelIds": "Channels notified for this group's incidents",
    "defaultFrequency": "Default check frequency in seconds applied to members (30–86400)",
    "defaultRegions": "Default regions applied to member monitors",
    "defaultAlertChannels": "Deprecated alias of alertChannelIds",
    "defaultEnvironmentId": "Default environment ID applied to member monitors",
    "healthThresholdType": "Health threshold type: COUNT or PERCENTAGE",
    "healthThresholdValue": "Health threshold value: count (0+) or percentage (0–100)",
    "suppressMemberAlerts": "Suppress member-level alert notifications when group manages alerting",
    "confirmationDelaySeconds": "Confirmation delay in seconds before group incident creation (0–600)",
    "recoveryCooldownMinutes": "Recovery cooldown in minutes after group incident resolves (0–60)",
    "managedBy": "Source creating this group: DASHBOARD, GIT, TERRAFORM, MCP or API (CLI = GIT until 2027-01-31). Defaults to API when omitted."
  },
  "UpdateResourceGroupRequest": {
    "name": "Human-readable name for this group",
    "description": "Optional description (max 500); null clears the existing value",
    "alertPolicyId": "Notification policy that runs for this group's incidents; null clears the existing value",
    "alertChannelIds": "Channels notified for this group's incidents; null clears the existing value",
    "defaultFrequency": "Default check frequency in seconds for members (30–86400); null clears",
    "defaultRegions": "Default regions for member monitors; null clears",
    "defaultAlertChannels": "Deprecated alias of alertChannelIds; null clears the existing value",
    "defaultEnvironmentId": "Default environment ID for member monitors; null clears",
    "healthThresholdType": "Health threshold type: COUNT or PERCENTAGE; null disables threshold",
    "healthThresholdValue": "Health threshold value; null disables threshold",
    "suppressMemberAlerts": "Suppress member-level alert notifications; null preserves current value",
    "confirmationDelaySeconds": "Confirmation delay in seconds; null clears",
    "recoveryCooldownMinutes": "Recovery cooldown in minutes; null clears",
    "managedBy": "New attribution source: DASHBOARD, GIT, TERRAFORM, MCP or API (CLI = GIT until 2027-01-31); null preserves current value."
  },
  "CreateWebhookEndpointRequest": {
    "url": "HTTPS endpoint that receives webhook event payloads",
    "description": "Optional human-readable description",
    "subscribedEvents": "Event types to deliver"
  },
  "UpdateWebhookEndpointRequest": {
    "url": "New webhook URL; null preserves current",
    "description": "New description; null preserves current",
    "subscribedEvents": "Replace subscribed events; null preserves current",
    "enabled": "Enable or disable delivery; null preserves current"
  },
  "CreateApiKeyRequest": {
    "name": "Human-readable name to identify this API key",
    "expiresAt": "Optional expiration timestamp in ISO 8601 format",
    "preset": "Preset expanded into scopes: ci-pr, ci-deploy, agent-responder, agent-author",
    "scopes": "Scopes to grant (default: full)",
    "tool": "Tool this key writes as on owner-enforced monitors (default: API; CLI = GIT until 2027-01-31)"
  },
  "UpdateApiKeyRequest": {
    "name": "New name for this API key"
  },
  "CreateMaintenanceWindowRequest": {
    "monitorId": "Monitor to attach this maintenance window to; null for org-wide",
    "startsAt": "Scheduled start of the maintenance window (ISO 8601)",
    "endsAt": "Scheduled end of the maintenance window (ISO 8601)",
    "repeatRule": "Reserved: iCal RRULE for recurring windows (stored but not yet honored)",
    "reason": "Human-readable reason for the maintenance (max 500 chars)",
    "suppressAlerts": "Whether to suppress alerts during this window (default: true)"
  },
  "UpdateMaintenanceWindowRequest": {
    "monitorId": "Monitor this window applies to; null switches the window to org-wide",
    "startsAt": "Updated start time (ISO 8601)",
    "endsAt": "Updated end time (ISO 8601)",
    "repeatRule": "Reserved: iCal RRULE for recurring windows (stored but not yet honored); null clears it",
    "reason": "Updated reason (max 500 chars); null clears the existing reason",
    "suppressAlerts": "Whether to suppress alerts during this window; null defaults to true"
  },
  "ResolveIncidentRequest": {
    "body": "Optional resolution message or post-mortem notes"
  },
  "MonitorTestRequest": {
    "type": "Monitor protocol type to test",
    "assertions": "Optional assertions to evaluate against the test result",
    "environmentId": "Environment to run in; required for browser and multi-step API code",
    "region": "Probe region for a code-bundle test (default: us-east)"
  },
  "AcquireDeployLockRequest": {
    "lockedBy": "Identity of the lock requester (e.g. hostname, CI job ID)",
    "ttlMinutes": "Lock TTL in minutes (default: 30, max: 60)"
  },
  "HttpMonitorConfig": {
    "url": "Target URL to send requests to",
    "method": "HTTP method: GET, POST, PUT, PATCH, DELETE, or HEAD",
    "customHeaders": "Additional HTTP headers to include in requests",
    "requestBody": "Request body content for POST/PUT/PATCH methods",
    "contentType": "Content-Type header value for the request body",
    "verifyTls": "Whether to verify TLS certificates (default: true)"
  },
  "TcpMonitorConfig": {
    "host": "Target hostname or IP address",
    "port": "TCP port to connect to",
    "timeoutMs": "Connection timeout in milliseconds"
  },
  "DnsMonitorConfig": {
    "hostname": "Domain name to resolve",
    "recordTypes": "DNS record types to query: A, AAAA, CNAME, MX, NS, TXT, SRV, SOA, CAA, PTR",
    "nameservers": "Custom nameservers to query (uses system defaults if omitted)",
    "timeoutMs": "Per-query timeout in milliseconds",
    "totalTimeoutMs": "Total timeout for all queries in milliseconds"
  },
  "IcmpMonitorConfig": {
    "host": "Target hostname or IP address to ping",
    "packetCount": "Number of ICMP packets to send",
    "timeoutMs": "Ping timeout in milliseconds"
  },
  "HeartbeatMonitorConfig": {
    "expectedInterval": "Expected heartbeat interval in seconds",
    "gracePeriod": "Grace period in seconds before marking as down"
  },
  "McpServerMonitorConfig": {
    "command": "Command to execute to start the MCP server",
    "args": "Command-line arguments for the MCP server process",
    "env": "Environment variables to pass to the MCP server process"
  },
  "SlackChannelConfig": {
    "webhookUrl": "Slack incoming webhook URL",
    "mentionText": "Optional mention text included in notifications, e.g. @channel"
  },
  "DiscordChannelConfig": {
    "webhookUrl": "Discord webhook URL",
    "mentionRoleId": "Optional Discord role ID to mention in notifications"
  },
  "EmailChannelConfig": {
    "recipients": "Email addresses to send notifications to"
  },
  "WebhookChannelConfig": {
    "url": "Webhook endpoint URL that receives alert payloads",
    "signingSecret": "HMAC secret for X-DevHelm-Signature header; omit for unsigned delivery",
    "customHeaders": "Additional HTTP headers to include in webhook requests"
  },
  "PagerDutyChannelConfig": {
    "routingKey": "PagerDuty Events API v2 routing (integration) key",
    "severityOverride": "Override PagerDuty severity mapping"
  },
  "OpsGenieChannelConfig": {
    "apiKey": "OpsGenie API key for alert creation",
    "region": "OpsGenie API region: us or eu"
  },
  "TeamsChannelConfig": {
    "webhookUrl": "Microsoft Teams incoming webhook URL"
  },
  "EscalationChain": {
    "steps": "Ordered escalation steps, evaluated in sequence",
    "onResolve": "Action when the incident resolves",
    "onReopen": "Action when a resolved incident reopens"
  },
  "EscalationStep": {
    "delayMinutes": "Minutes to wait before executing this step (0 = immediate)",
    "channelIds": "Alert channel IDs to notify in this step",
    "requireAck": "Whether an acknowledgment is required before escalating",
    "repeatIntervalSeconds": "Repeat notification interval in seconds until acknowledged"
  },
  "MatchRule": {
    "type": "Rule type used to evaluate incidents and status events",
    "value": "Comparison value for single-value rules like severity_gte",
    "monitorIds": "Monitor UUIDs to match for monitor_id_in rules",
    "regions": "Region codes to match for region_in rules",
    "values": "Values list for multi-value rules like monitor_type_in"
  }
}
