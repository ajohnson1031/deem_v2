# Admin Tools

The admin tooling exists to make conversions operable and demo-friendly.

## Backend Admin Endpoints

### Conversion Detail

```txt
GET /admin/conversions/:id
```

Returns:

- conversion status
- normalized display contract
- user summary
- gift card summary
- bank summary
- quote summary
- raw event history

### Reconciliation Event Log

```txt
GET /admin/conversions/:id/events?category=all
```

Supported categories:

```txt
all
status
provider
ledger
action
admin
error
job
step
misc
```

### Search

```txt
GET /admin/search/conversions?q=<query>&status=<status>&provider=<provider>&failure=<failure>&dateRange=<dateRange>
```

Searches by:

- conversion ID
- user ID
- gift card ID
- bank account ID
- user email
- user phone

Filters by:

- status
- provider event
- failure outcome
- date range

## Mobile Admin Screens

```txt
/(app)/admin/conversions
/(app)/admin/conversions/search
/(app)/admin/conversions/[id]
/(app)/admin/conversions/[id]/events
```

## Current Admin Purpose

For MVP, admin tools support:

- demo lookup
- failed conversion diagnosis
- event timeline inspection
- provider reconciliation
- retry/requeue workflows
- queue monitoring
