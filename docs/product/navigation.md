# Navigation Model

## Primary Navigation

Bottom navigation contains only primary destinations:

```txt
Home
Cards
Wallet
Activity
Profile
```

## Screen Types

### Primary

Home, Cards, Wallet, Activity, Profile.

### Secondary

Banks, Notifications, Security, Identity, About, Developer.

### Flow

Add Card, Quote, Confirm, Processing, Receipt, Withdraw.

### Detail

Conversion Detail, Card Detail, Bank Detail, Receipt Detail.

### Utility

Settings, Support, About.

### Privileged

Admin Search, Admin Conversion, Admin Timeline, Diagnostics.

## Navigation Rules

- Primary to primary uses bottom tabs.
- Primary to secondary uses push navigation.
- Flow screens use modal or full-screen modal presentation.
- Processing uses replace navigation to prevent duplicate submission.
- Details use push navigation.
- Bottom navigation is hidden during financial workflows.
- Admin is hidden behind Profile → Developer.
