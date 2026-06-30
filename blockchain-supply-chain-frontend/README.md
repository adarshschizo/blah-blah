# Blockchain Supply Chain Tracker

This project is a blockchain-based supply chain tracker that allows users to manage and verify products throughout their lifecycle. The application is built using React and TypeScript, leveraging Vite as the build tool.

## Features

- **User Authentication**: Connect your wallet to access the application.
- **Product Management**: Create, view, and manage products in the supply chain.
- **Shipment Tracking**: Track shipments and their statuses in real-time.
- **Ownership Transfer**: Transfer ownership of products securely.
- **Product Verification**: Verify the authenticity of products using blockchain technology.
- **Role Management**: Manage user roles and permissions within the application.

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node package manager)

### Installation

1. Clone the repository:

   ```
   git clone <your-repository-url>
   ```

2. Navigate to the project directory:

   ```
   cd blockchain-supply-chain-frontend
   ```

3. Install the dependencies:

   ```
   npm install
   ```

4. Create environment file:

   ```
   copy .env.example .env
   ```

5. Update `.env` values for your contract, API, and network.

### Running the Application

To start the development server, run:

```
npm run dev
```

The application will be available at `http://localhost:5173` by default.

### Building for Production

To build the application for production, run:

```
npm run build
```

The production-ready files will be generated in the `dist` directory.

## Production Checklist

Before deploying, validate the following runtime and environment requirements:

1. Environment Variables

- `VITE_CONTRACT_ADDRESS` is set to the deployed supply chain contract.
- `VITE_API_BASE_URL` points to the production API endpoint.
- `VITE_NETWORK_ID` matches your target blockchain network.

2. Wallet and Chain Validation

- MetaMask connection works in production origin.
- Connected chain ID matches `VITE_NETWORK_ID`.
- Contract calls (`createProduct`, `verifyProduct`, `transferOwnership`) succeed on target network.

3. API Validation

- `/shipments` endpoint returns expected payload shape.
- `/roles` and role assignment endpoints respond with valid data.
- CORS allows requests from the deployed frontend domain.

4. Build and Test Gates

- `npm run build` passes with no TypeScript errors.
- `npm test` passes in CI before deployment.

5. Release Runtime Smoke Test

- Connect wallet and navigate protected routes.
- Create a product and verify transaction hash display.
- Verify a product ID (manual and QR upload path).
- Open Shipments and Roles pages and confirm empty/error states render correctly when backend has no data.

## Usage

Once the application is running, you can connect your wallet and start managing products in the supply chain. Navigate through the various pages to explore the features.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build production assets
- `npm run preview` - Preview production build locally
- `npm test` - Run test suite

## CI

This repository includes a GitHub Actions workflow in `.github/workflows/ci.yml` that runs tests and build on pushes and pull requests.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.