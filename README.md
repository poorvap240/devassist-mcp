# DevAssist MCP

A custom **Model Context Protocol (MCP) server** built with JavaScript and Node.js, designed to provide developer-focused tools through a standardized interface.

## Features

- **Calculator Tool:** Perform addition, subtraction, multiplication, and division.
- **GitHub User Tool:** Fetch public GitHub profile information using the GitHub REST API.
- **MCP Integration:** Expose developer tools through the Model Context Protocol.
- **Input Validation:** Validate tool inputs using Zod.
- **Error Handling:** Handle API errors and invalid operations.

## Tech Stack

- JavaScript (ES Modules)
- Node.js
- Model Context Protocol (MCP) SDK
- Zod
- GitHub REST API

## Project Structure

```text
devassist-mcp/
├── src/
│   ├── index.js
│   └── tools/
│       └── github.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Available Tools

### 1. Calculator

Tool name: `calculate`

Performs basic mathematical operations.

**Inputs:**
- `a`: First number
- `b`: Second number
- `operation`: `add`, `subtract`, `multiply`, or `divide`

**Example:**

```json
{
  "a": 10,
  "b": 5,
  "operation": "multiply"
}
```

**Output:**

```text
Result: 50
```

### 2. GitHub User

Tool name: `get_github_user`

Fetches public information about a GitHub user.

**Input:**

- `username`: GitHub username

**Example:**

```json
{
  "username": "poorvap240"
}
```

**Output includes:**
- Username
- Name
- Bio
- Public repositories
- Followers
- GitHub profile URL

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

### 4. Start the server

```bash
npm start
```

## Testing with MCP Inspector

You can test the server using the MCP Inspector.

```bash
npx @modelcontextprotocol/inspector
```

Configure the server with:

- **Command:** `node`
- **Arguments:** `src/index.js`
- **Working Directory:** Project folder path

## Future Improvements

- Add more developer-focused tools.
- Integrate additional GitHub API features.
- Add repository information and issue-fetching tools.
- Improve error handling and validation.

## Author

**Poorva Pandey**

- GitHub: [poorvap240](https://github.com/poorvap240)
- Project: [DevAssist MCP](https://github.com/poorvap240/devassist-mcp)
