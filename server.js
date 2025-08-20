// server.js
const express = require('express');
const bodyParser = require('body-parser');
const { handleRpcCall } = require('./handlers');
const { getToolSchema } = require('./schema');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// RPC Endpoint
app.post('/rpc', async (req, res) => {
  const { method, params, id } = req.body;

  try {
    const result = await handleRpcCall(method, params);
    res.json({ jsonrpc: '2.0', result, id });
  } catch (error) {
    res.status(400).json({ jsonrpc: '2.0', error: { code: -32000, message: error.message }, id });
  }
});

// Schema Endpoint
app.get('/schema', (req, res) => {
  res.json({ tools: getToolSchema() });
});

app.listen(PORT, () => {
  console.log(`MCP Guestbook server running on http://localhost:${PORT}`);
});