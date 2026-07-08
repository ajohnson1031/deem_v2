# 9B6.10.14.3 Pre-commit Mobile Test Summary

## Policy

Pre-commit should be fast enough to keep enabled.

Run:

```txt
lint-staged
mobile test summary
```

Do not run:

```txt
coverage / Cobertura
```

Coverage belongs in CI or explicit local diagnostics because it is slower and can generate large artifacts.

## Hook

```sh
#!/usr/bin/env sh

npm exec lint-staged

cd mobile || exit 1
npm run test:summary
```

## Why `cd mobile`

The Vitest config and package scripts live inside the `mobile` workspace, so the hook must enter `mobile/` before running the summary command.
