#!/usr/bin/env node
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import PayPalAgentToolkit from "./modelcontextprotocol/toolkit.js";

// Parse command line arguments
const args = process.argv.slice(2);
let accessToken = process.env.PAYPAL_ACCESS_TOKEN;
let tools = "all";

for (let i = 0; i < args.length; i++) {
  if (args[i] === "--tools") {
    tools = args[i + 1];
    i++;
  }
}

// For testing purposes, use a dummy token if not provided
if (!accessToken) {
  console.error("Warning: PAYPAL_ACCESS_TOKEN not provided, using dummy token for testing");
  accessToken = "dummy_token_for_testing";
}

const server = new PayPalAgentToolkit({
  accessToken: accessToken,
  configuration: {
    actions: tools === "all" ? {
      invoices: { create: true, list: true, send: true, sendReminder: true, cancel: true, generateQRC: true },
      products: { create: true, list: true, update: true },
      subscriptionPlans: { create: true, list: true, show: true },
      shipment: { create: true, show: true, cancel: true },
      orders: { create: true, get: true },
      disputes: { list: true, get: true },
    } : {}
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("PayPal MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});