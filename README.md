# Hackathon Front

React and Vite prototype for converting illustrative bond quantities into currency values and vice versa. The application uses static example prices and rates, not live financial data.

## Local setup

Requirements: Node.js 22 and Yarn Classic 1.x.

```bash
git clone https://github.com/lucasccgomes/hackathon-front.git
cd hackathon-front
corepack enable
yarn install --frozen-lockfile
yarn dev
```

Open the URL printed by Vite. No accounts, API keys or backend are required.

## Build and tests

```bash
yarn build
node --test test/*.test.js
```

The calculation tests cover both conversion directions and invalid input. This is an educational prototype, not a real investment pricing tool.
