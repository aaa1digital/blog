---
title: "What is MCP: A No Bull Explainer"
slug: what-is-mcp
summary:
date: 2026-09-18T00:00:00+00:00
featured: true
tags:
  - ai
  - mcp
atUri: at://did:plc:zxe32ewap4um43mnonba4fyx/site.standard.document/3mvsgenptry25
---
Model Context Protocol (MCP) is a way for AI Agents to connect to an external application (usually on the internet) to gather information and perform tasks.

That's it. No magic.
## Breaking Down the Jargon

I have read so many descriptions of AI tools that are riddled with jargon. "MCP is a HTTP-stream-based protocol for agentic interfaces." "MCP does not use SSE because it now favours streamable HTTP." "MCP is a stdio-based server to connect to an LLM."

Blah blah blah.

Model context protocol is a standard that uses existing technologies. The standard is new. The technologies are not.

HTTP is a transport protocol that defines how two applications connect and communicate over the internet.

MCP is a semantics protocol that defines how LLM-based software can perform actions in another application. MCP connections are often transmitted over HTTP using POST requests.
## The Simplest MCP Connector
1. An HTTP endpoint that responds to POST with JSON-RPC in the content type, and GET that returns 405 Method Not Allowed. The GET endpoint can be used for an event stream, but we're focusing on simplicity here.
2. The POST body is a JSON-RPC request object and the server replies synchronously with a single JSON-RPC response object.
3. The client sends `id`, `method: "initialize"`, `protocolVersion`, `capabilities`, and `clientInfo`.
4. The server responds with `protocolVersion`, `capabilities`, `serverInfo`.
5. The client then POSTs `notifications/initialized`and the server replies `202 Accepted` with empty body.
6. Tada! We have a connection!
7. The AI Agent POSTs `tools/list` to fetch tools or `tools/call` with an `id`.
8. The server always responds with an `id` that matches request `id`.
9. The AI Agent uses the `id` to keep track of which response belongs to which request. We're doing HTTP here, so the ID is superfluous, it is essential if you add an HTTP stream that can respond to multiple calls.
10. Errors: JSON-RPC error object (`code`/`message`) in place of `result`, still plain POST/JSON, no special HTTP status needed beyond 200.

### NEW!
MCP sessions are now stateless. Are you managing `Mcp-Session-Id`? No need!

```mermaid
sequenceDiagram
    participant C as AI Agent
    participant S as Server
    C->>S: POST / {method: initialize, id: 1}
    S-->>C: 200 result: protocolVersion, capabilities, serverInfo, id: 1
    C->>S: POST / {method: notifications/initialized}
    S-->>C: 202 Accepted (empty body)
    C->>S: POST / {method: tools/list, id: 2}
    S-->>C: 200 result: tools, id: 2
    C->>S: POST / {method: tools/call, id: 3}
    S-->>C: 200 result or error, id: 3
```

## Misconceptions About MCP
### MCP No Longer Recommends Server Sent Events
This confusion comes from the semantics of "Streamable HTTP" vs SSE (Server Sent Events). The MCP spec used to require SSE for remote connections and std IO when the MCP was on the same host as the agent. The original specification in 2024 required an SSE endpoint and a separate `/messages` endpoint. 

In the current spec, MCP requires one endpoint with an optional upgrade to SSE. The wording is confusing here because the spec references [Streamable HTTP](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) under "Transports" and states that this is a replacement for HTTP+SSE. These statements are accurate, but once you read the spec, you realize that the only way to implement Streamable HTTP is by using server-sent events.
### MCP Is Just an API
If you want to split hairs and say that since API stands for "Application Programming Interface," then, yes, it is an interface of sorts for programming an application.

But your hair splitting would be out of touch with the way people talk. API these days usually means a set of HTTP endpoints that responds with JSON accessed over REST or GraphQL.

JSON APIs have been around for a long time now! And many of them don't work well with AI agents. A large API specification is hard for an agent to reason about, which makes it difficult to accomplish tasks with a 1-1 mapping between an API and an MCP tool. 

MCP defines the semantics that give agents the information they need to string together novel workflows and tasks.
### MCP is a New Technology
MCP is only a new standard. It is based on existing technologies, and this is what makes it powerful. The MCP standard lets us quickly develop new user experiences because it uses existing technologies for connecting two applications.