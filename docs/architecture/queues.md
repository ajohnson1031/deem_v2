# Queue Architecture

Deem uses BullMQ and Redis for asynchronous conversion processing.

Queue responsibilities:

- process conversions
- recover failed jobs
- monitor stuck conversions
- power admin queue tooling
