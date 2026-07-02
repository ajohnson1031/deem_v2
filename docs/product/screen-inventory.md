# Screen Inventory

## Primary Screens

| Screen   | Purpose                     | Entry              |
| -------- | --------------------------- | ------------------ |
| Home     | Dashboard and current state | Login / bottom tab |
| Cards    | Gift card inventory         | Bottom tab         |
| Wallet   | Assets and payouts          | Bottom tab         |
| Activity | Historical record           | Bottom tab         |
| Profile  | Account management          | Bottom tab         |

## Secondary Screens

| Screen        | Parent  |
| ------------- | ------- |
| Banks         | Wallet  |
| Notifications | Profile |
| Security      | Profile |
| Identity      | Profile |
| About         | Profile |
| Developer     | Profile |

## Flow Screens

| Screen             | Experience |
| ------------------ | ---------- |
| Add Card           | Conversion |
| Quote              | Conversion |
| Confirm            | Conversion |
| Processing         | Conversion |
| Receipt            | Conversion |
| Withdraw           | Withdrawal |
| Review Withdrawal  | Withdrawal |
| Withdrawal Success | Withdrawal |

## Detail Screens

| Screen            | Object     |
| ----------------- | ---------- |
| Conversion Detail | Conversion |
| Card Detail       | Card       |
| Bank Detail       | Bank       |
| Receipt Detail    | Receipt    |

## Privileged Screens

| Screen           | Purpose            |
| ---------------- | ------------------ |
| Admin Search     | Lookup             |
| Admin Conversion | Diagnostics        |
| Admin Timeline   | Event inspection   |
| Diagnostics      | Environment health |

## Responsibility Matrix

| Domain     | Owns                |
| ---------- | ------------------- |
| Home       | Snapshot only       |
| Cards      | Gift card lifecycle |
| Wallet     | Assets and payouts  |
| Activity   | Historical record   |
| Profile    | User account        |
| Conversion | Guided workflow     |
| Admin      | Operational tooling |
