---
subject: IT Elective 3
date: 2026-10-02
type: discussion
tags: [elective3, serverless, event-driven]
---

# Serverless Computing

- Focus on writing code
- Don't have to manage the servers directly

## Traditional vs serverless integration
*(Explanation from Gemini.)* A traditional server approach requires manually building, configuring, and maintaining the infrastructure that connects your systems. Instead of native cloud "glue", you write custom, persistent software to manage how data moves between applications.

| Aspect | Traditional server | Serverless |
|---|---|---|
| Trigger mechanism | **Continuous polling/listening**: code must run constantly to monitor databases or queues for changes | **Event-driven**: the cloud provider triggers functions only when an event occurs |
| System coupling | **Tightly coupled**: services often share resources on the same server, so dependencies are harder to untangle | **Decoupled**: small, independent functions communicate via standard APIs and event buses |
| Connectivity | **Custom glue code**: manually write and maintain routing, socket connections, and retry logic | **Built-in connectors**: managed tools (like API Gateways) handle routing and protocol translation |
| Maintenance burden | **High overhead**: configure, patch, and scale the OS, web servers (Nginx, Apache), and firewall rules | **Zero infrastructure**: the provider manages all servers, so you focus on integration logic |

## The core difference in practice
**Traditional:** to connect a user upload to a third-party processing API, you must provision a server, set up an HTTP listener, manage security certificates, write code to watch a directory, handle concurrent file streams, and scale the hardware if thousands of files arrive at once.

**Serverless:** configure the cloud storage bucket to automatically fire a lightweight function the moment a file lands, bypassing the network and server setup entirely.