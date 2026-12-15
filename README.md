# DevAssist MCP

[![Tests](https://github.com/poorvap240/devassist-mcp/actions/workflows/tests.yml/badge.svg)](https://github.com/poorvap240/devassist-mcp/actions/workflows/tests.yml)

A developer-focused **Model Context Protocol (MCP) server** built with JavaScript and Node.js. DevAssist MCP provides developer productivity tools through standardized MCP interfaces, combining GitHub REST API integration with mathematical utilities.

## Features

- **Calculator:** Perform basic mathematical operations.
- **GitHub User Lookup:** Fetch public GitHub profile information.
- **Repository Management:** List repositories and retrieve repository details.
- **Issue Tracking:** Fetch open repository issues.
- **Pull Request Tracking:** Retrieve repository pull requests.
- **Repository Search:** Search GitHub repositories by keyword.
- **Input Validation:** Validate tool arguments using Zod.
- **Error Handling:** Handle API failures, network errors, timeouts and rate limits.
- **Authentication:** Protect the HTTP endpoint using Bearer token authentication.
- **Multiple Transports:** Support STDIO and Streamable HTTP.
- **Automated Testing:** Unit and integration tests using Vitest.
- **CI/CD:** Automated testing through GitHub Actions.

## Tech Stack

| Technology              | Purpose                  |
| ----------------------- | ------------------------ |
| JavaScript (ES Modules) | Application development  |
| Node.js                 | Runtime                  |
| Express.js              | HTTP server              |
| MCP SDK                 | MCP communication        |
| Zod                     | Input validation         |
| GitHub REST API         | External API integration |
| Vitest                  | Automated testing        |
| GitHub Actions          | Continuous integration   |
| Render                  | Cloud deployment         |

## Architecture

```text
                 MCP Client
                     |
          +----------+----------+
          |                     |
     STDIO Transport       HTTP Transport
          |                     |
      src/index.js         src/http.js
          |                     |
          +----------+----------+
                     |
                createServer()
                src/server.js
                     |
          +----------+----------+
          |                     |
     Calculator Tool       GitHub Tools
                                |
                          GitHub REST API
```

## Available MCP Tools

DevAssist MCP exposes seven tools.

| Tool                     | Description                                        |
| ------------------------ | -------------------------------------------------- |
| `calculate`              | Addition, subtraction, multiplication and division |
| `get_github_user`        | Fetch public GitHub profile information            |
| `list_repos`             | List a user's public repositories                  |
| `get_repo_details`       | Retrieve repository information                    |
| `get_repo_issues`        | Fetch open repository issues                       |
| `get_repo_pull_requests` | Retrieve pull requests                             |
| `search_repositories`    | Search GitHub repositories                         |

### Calculator Example

Tool: `calculate`

```json
{
  "a": 10,
  "b": 5,
  "operation": "multiply"
}
```

Output:

```text
Result: 50
```

Supported operations: `add`, `subtract`, `multiply`, `divide`.

Division by zero is handled with an error response.

### GitHub User Lookup

Tool: `get_github_user`

```json
{
  "username": "poorvap240"
}
```

Returns:

- Username
- Name
- Bio
- Public repositories
- Followers
- GitHub profile URL

### Repository Tools

- `list_repos`: Lists public repositories with a configurable limit.
- `get_repo_details`: Returns repository description, language, stars, forks, open issues and default branch.
- `get_repo_issues`: Fetches open issues while excluding pull requests.
- `get_repo_pull_requests`: Returns pull request details, authors and branch information.
- `search_repositories`: Searches repositories using a keyword.

Repository tools support configurable result limits between 1 and 30 where applicable.

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/poorvap240/devassist-mcp.git
```

### 2. Navigate to the project

```bash
cd devassist-mcp
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the STDIO server

```bash
npm start
```

The STDIO server is designed to be launched by an MCP-compatible client.

## Running the HTTP Server

Start the Streamable HTTP server:

```bash
npm run start:http
```

The server runs on the configured `PORT` environment variable, or port 3000 locally.

### HTTP Endpoints

| Endpoint  | Method | Purpose           |
| --------- | ------ | ----------------- |
| `/health` | GET    | Health check      |
| `/mcp`    | POST   | MCP communication |

The MCP endpoint requires Bearer token authentication.

### Authentication Configuration

Set the following environment variables:

| Variable         | Required     | Purpose                       |
| ---------------- | ------------ | ----------------------------- |
| `MCP_AUTH_TOKEN` | Yes for HTTP | Bearer authentication         |
| `GITHUB_TOKEN`   | No           | Higher GitHub API rate limits |

PowerShell example:

```powershell
$env:MCP_AUTH_TOKEN="your_secure_token"
$env:GITHUB_TOKEN="your_github_token"
npm run start:http
```

Never commit actual tokens or expose secrets in source code or public repositories.

## Production Deployment

The HTTP server is deployed on Render.

**Production URL:** https://devassist-mcp.onrender.com

Health check:

```text
https://devassist-mcp.onrender.com/health
```

The production MCP endpoint is:

```text
https://devassist-mcp.onrender.com/mcp
```

A valid Bearer token is required to access the MCP endpoint.

## Testing

Run all automated tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Generate a coverage report:

```bash
npx vitest run --coverage
```

### Current Testing Results

- 16 automated tests passing.
- 3 test files.
- 80.51% statement coverage.
- 100% function coverage.

Tests cover GitHub API helper behavior, GitHub tool execution, MCP tool registration, calculator operations and error handling.

## Testing with MCP Inspector

Launch MCP Inspector:

```bash
npx -y @modelcontextprotocol/inspector
```

For the local STDIO server, configure:

| Setting   | Value          |
| --------- | -------------- |
| Transport | STDIO          |
| Command   | `node`         |
| Arguments | `src/index.js` |

For the deployed HTTP server, configure:

| Setting       | Value                                    |
| ------------- | ---------------------------------------- |
| Transport     | Streamable HTTP                          |
| URL           | `https://devassist-mcp.onrender.com/mcp` |
| Authorization | Bearer token                             |

Connect and execute the available tools through the Inspector interface.

## Continuous Integration

GitHub Actions automatically runs the test suite on pushes and pull requests targeting the `main` or `master` branches.

Workflow:

```text
.github/workflows/tests.yml
```

## Project Structure

```text
devassist-mcp/
├── .github/
│   └── workflows/
│       └── tests.yml
├── src/
│   ├── index.js
│   ├── http.js
│   ├── server.js
│   └── tools/
│       └── github.js
├── tests/
│   ├── github.test.js
│   ├── github-tools.test.js
│   └── server.test.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Future Improvements

- Add more developer productivity tools.
- Expand GitHub API integrations.
- Improve observability and logging.
- Add rate limiting and additional security controls.
- Expand edge-case and integration testing.

## Author

**Poorva Pandey**

- GitHub: https://github.com/poorvap240
- Project: https://github.com/poorvap240/devassist-mcp
