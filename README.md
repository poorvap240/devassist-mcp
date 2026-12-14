# DevAssist MCP

[![Tests](https://github.com/poorvap240/devassist-mcp/actions/workflows/tests.yml/badge.svg)](https://github.com/poorvap240/devassist-mcp/actions/workflows/tests.yml)

A developer-focused **Model Context Protocol (MCP) server** built using JavaScript and Node.js. DevAssist MCP exposes useful developer tools through a standardized interface, including GitHub API integration and mathematical calculations.

## Features

- **Calculator:** Perform basic mathematical operations.
- **GitHub User Lookup:** Fetch public GitHub profile information.
- **Repository Management:** List repositories and retrieve detailed repository information.
- **Issue Tracking:** Fetch repository issues.
- **Pull Request Tracking:** Retrieve repository pull requests.
- **Repository Search:** Search GitHub repositories by query.
- **Input Validation:** Validate tool inputs using Zod.
- **Error Handling:** Handle API failures, timeouts, rate limits, and invalid resources.
- **Automated Testing:** Unit and MCP integration tests using Vitest.
- **CI/CD:** Automatically run tests through GitHub Actions.

## Tech Stack

| Technology | Purpose |
|---|---|
| JavaScript (ES Modules) | Application development |
| Node.js | Runtime environment |
| MCP SDK | MCP server and client communication |
| Zod | Input validation |
| GitHub REST API | GitHub data integration |
| Vitest | Automated testing |
| GitHub Actions | Continuous integration |

## Architecture

```text
MCP Client
    |
    v
MCP Server (src/server.js)
    |
    +---- Calculator Tool
    |
    +---- GitHub Tools
              |
              v
        GitHub REST API

src/index.js
    |
    v
STDIO Transport
    |
    v
MCP Client Connection
```

## Project Structure

```text
devassist-mcp/
├── .github/
│   └── workflows/
│       └── tests.yml
├── src/
│   ├── index.js
│   ├── server.js
│   └── tools/
│       └── github.js
├── tests/
│   ├── github.test.js
│   └── server.test.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Available MCP Tools

DevAssist MCP currently exposes seven tools.

| Tool | Description |
|---|---|
| `calculate` | Performs addition, subtraction, multiplication, and division. |
| `get_github_user` | Fetches public GitHub user information. |
| `list_repos` | Lists a user's public repositories. |
| `get_repo_details` | Retrieves repository details. |
| `get_repo_issues` | Fetches repository issues. |
| `get_repo_pull_requests` | Retrieves repository pull requests. |
| `search_repositories` | Searches GitHub repositories. |

### 1. Calculator

**Tool:** `calculate`

Inputs:
- `a`: First number
- `b`: Second number
- `operation`: `add`, `subtract`, `multiply`, or `divide`

Example:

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

### 2. GitHub User Lookup

**Tool:** `get_github_user`

Input:

```json
{
  "username": "poorvap240"
}
```

Returns public profile information such as:
- Username
- Name
- Bio
- Public repositories
- Followers
- GitHub profile URL

### 3. List Repositories

**Tool:** `list_repos`

Lists public repositories for a GitHub user, with a configurable result limit.

### 4. Repository Details

**Tool:** `get_repo_details`

Fetches repository information including:
- Repository name
- Description
- Programming language
- Stars and forks
- Open issues
- Default branch
- Repository URL

### 5. Repository Issues

**Tool:** `get_repo_issues`

Fetches open issues from a specified repository, excluding pull requests.

### 6. Pull Requests

**Tool:** `get_repo_pull_requests`

Retrieves repository pull requests, including their state, author, source branch, and target branch.

### 7. Repository Search

**Tool:** `search_repositories`

Searches GitHub repositories using a search query and returns matching repository information.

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

### 4. Start the MCP server

```bash
npm start
```

The server communicates through STDIO transport and is intended to be launched by an MCP-compatible client.

## GitHub API Configuration

A GitHub personal access token can optionally be configured using the `GITHUB_TOKEN` environment variable.

Without a token, the server uses GitHub's unauthenticated API access and is subject to lower rate limits.

PowerShell:

```powershell
$env:GITHUB_TOKEN="your_github_token"
npm start
```

Never commit your actual token or expose it in your repository.

## Testing

Run the automated test suite:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

The project includes:
- GitHub API helper unit tests.
- MCP server integration tests.
- Tool registration tests.
- Calculator execution tests.
- Error-handling tests.

## Continuous Integration

GitHub Actions automatically executes the test suite on pushes and pull requests targeting the `main` or `master` branches.

Workflow file:

```text
.github/workflows/tests.yml
```

## Testing with MCP Inspector

Launch MCP Inspector:

```bash
npx -y @modelcontextprotocol/inspector
```

Configure the STDIO server:

| Setting | Value |
|---|---|
| Command | `node` |
| Arguments | `src/index.js` |
| Working Directory | Your project folder |

Connect to the server and use the available tools through the Inspector interface.

## Future Improvements

- Add more developer productivity tools.
- Expand GitHub API integrations.
- Add additional integration and edge-case tests.
- Improve documentation and observability.

## Author

**Poorva Pandey**

- GitHub: [poorvap240](https://github.com/poorvap240)
- Project Repository: [DevAssist MCP](https://github.com/poorvap240/devassist-mcp)
