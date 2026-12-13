\# DevAssist MCP



A custom \*\*Model Context Protocol (MCP) server\*\* built with JavaScript and Node.js, designed to provide developer-focused tools through a standardized interface.



\## Features



\- \*\*Calculator Tool:\*\* Perform addition, subtraction, multiplication, and division.

\- \*\*GitHub User Tool:\*\* Fetch public GitHub profile information using the GitHub REST API.

\- \*\*MCP Integration:\*\* Expose tools to MCP-compatible clients.

\- \*\*Input Validation:\*\* Validate tool inputs using Zod.

\- \*\*Error Handling:\*\* Handle API errors and invalid operations.



\## Tech Stack



\- JavaScript (ES Modules)

\- Node.js

\- Model Context Protocol (MCP) SDK

\- Zod

\- GitHub REST API



\## Project Structure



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



\## Available Tools



\### 1. calculate



Performs basic mathematical operations.



Inputs:

\- `a`: First number

\- `b`: Second number

\- `operation`: add, subtract, multiply, or divide



\### 2. get\_github\_user



Fetches public GitHub profile information.



Input:

\- `username`: GitHub username



Returns:

\- Username

\- Name

\- Bio

\- Public repositories

\- Followers

\- Profile URL



\## Installation



Clone the repository:



```bash

git clone https://github.com/poorvap240/devassist-mcp.git

cd devassist-mcp

```



Install dependencies:



```bash

npm install

```



Start the server:



```bash

npm start

```



\## Testing with MCP Inspector



Run MCP Inspector:



```bash

npx -y @modelcontextprotocol/inspector

```



Configure the STDIO server:



\- Command: `node`

\- Arguments: `src/index.js`

\- Working Directory: Project directory



Connect and test the available tools.



\## Future Improvements



\- GitHub repository information tool

\- GitHub repository search

\- More developer productivity tools

\- Additional API integrations



\## Author



\*\*Poorva Pandey\*\*



GitHub: \[@poorvap240](https://github.com/poorvap240)

