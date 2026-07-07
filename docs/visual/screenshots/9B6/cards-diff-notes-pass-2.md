# Cards Visual Diff Notes — Pass 2

## Screen

```txt
Cards
```

## Overall status

```txt
Needs patch
```

## Deltas addressed in 9B6.10

| Area                | Expected                             | Prior state                                       | Severity    |
| ------------------- | ------------------------------------ | ------------------------------------------------- | ----------- |
| Saved card metadata | Processor + masked card detail       | Brand + last4 line, generic network/status blocks | Needs patch |
| Status              | Plain card state text                | Badge/pill status treatment                       | Needs patch |
| Icons               | Lucide/system iconography            | Text `+` and no card metadata icon                | Needs patch |
| Card rhythm         | Compact dark brand cards             | Cards read slightly over-padded/generic           | Needs patch |
| Typography          | More controlled card-local hierarchy | Shared variants only                              | Minor       |

## Patch scope

Only patch these:

```txt
CardsScenario layout
Cards card metadata
Cards status treatment
Cards local typography
Cards source tests/docs
```

Do not patch these:

```txt
Cards model
Add Card flow
Bottom tabs
Home
Wallet
Activity
Profile
```

## SSOT tokens preserved

```txt
My Cards
Add card
Visa
Amazon
Target
Best Buy
Convert
Expired
Unable to load cards
Loading cards…
Add Card
```

## QA after patch

```bash
npm run ssot:qa
```
