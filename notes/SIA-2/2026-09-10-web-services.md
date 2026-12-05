---
subject: System Integration and Architecture 2
date: 2026-09-10
type: slides + own notes
tags: [sia2, web-services, rest, soap, graphql, grpc]
---

# Web Services in System Integration and Architecture

How standardized protocols bridge disparate systems, enabling communication, data exchange, and process orchestration across networks.

> [!note] My notes
> Standardized protocols for software.

## What are web services?
Standard middleware protocols that let distinct systems communicate and exchange data over a network, removing language, OS, and hardware barriers using open formats like XML and JSON.

- **Standardized** – open protocols (HTTP, XML, JSON) ensure cross-platform compatibility
- **Decoupled** – systems interact via explicit APIs without tight internal dependencies
- **Interoperable** – legacy backends and modern frontends communicate seamlessly

## Core uses
- **Application integration** – connecting different software systems within an organization
- **Cross-platform interoperability** – ex. a Swift/Kotlin mobile app exchanging data with a Java/Python backend
- **Code reusability** – expose business logic or data as a service so systems reuse it
- **Third-party API consumption** – payment processing, weather data, etc.

## Where they're used
| Domain | Examples |
|---|---|
| E-commerce and retail | Payment gateways, shipping and logistics, inventory management |
| Mobile and web apps | Single Page Applications (SPAs), mobile apps |
| Financial and banking | Core banking integration, open banking, fraud detection |
| Enterprise and cloud | Microservices architecture, SaaS integration |
| IoT and smart devices | Telemetry data processing |

> [!note] My notes
> - E-commerce = web store + mobile shopping app + physical warehouse
> - Most banks use less paper because of online banking; online banking is more secure through OTPs
> - Microservices are used by ERP
> - Telemetry? processing, sensors, Raspberry Pi; look up *actuator*

## Architectural patterns

### REST – Representational State Transfer
- **Protocol:** exclusively HTTP/HTTPS
- **Data format:** JSON (primary), XML, plain text, HTML
- **Verbs:** GET, POST, PUT, DELETE
- **State:** stateless; each request carries full context
- **Best for:** web and mobile apps, microservices, scalable public APIs

Dominant pattern for public-facing APIs because of simplicity and HTTP-native semantics. *Most popular because of HTTP.*

### SOAP – Simple Object Access Protocol
- **Protocol:** HTTP, SMTP, TCP
- **Data format:** XML only
- **Contract:** strictly typed via WSDL schemas
- **Security:** built-in WS-Security and ACID transactional support
- **Best for:** enterprise application integration (EAI), banking and financial transactions, strict compliance environments

> [!note] My notes
> WSDL = Web Service Description Language (used for exchanging messages)

### GraphQL
- HTTP, JSON
- Single-endpoint query language; clients specify the exact data structure
- Eliminates over-fetching and under-fetching; ideal for data-heavy clients with complex nested relationships

### gRPC
- HTTP/2, Protocol Buffers
- Binary serialization for minimal payload size and maximum speed
- Built for high-performance inter-microservice communication, real-time streaming, low latency

## Sample data formats

**JSON**
```json
{
  "user": {
    "id": 101,
    "name": "Jane Doe",
    "email": "jane.doe@example.com",
    "isActive": true,
    "roles": ["Admin", "Developer"],
    "address": {
      "city": "Seattle",
      "country": "USA"
    }
  }
}
```

**XML**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<user id="101">
  <name>Jane Doe</name>
  <email>jane.doe@example.com</email>
  <isActive>true</isActive>
  <roles>
    <role>Admin</role>
    <role>Developer</role>
  </roles>
  <address>
    <city>Seattle</city>
    <country>USA</country>
  </address>
</user>
```

Related: [[2026-09-03-apis]], [[2026-08-27-middleware]]