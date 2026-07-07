#!/usr/bin/env node
/**
 * konomi-signer-api · HTTP proxy for konomi-signer
 * Sovereign Ed25519 trial signer · imported by every estate product's forge.html · key stays on laptop · MIT · ◊·κ=1
 *
 * Zero-dependency Node HTTP server exposing konomi-signer functionality over REST.
 */
import { createServer } from 'node:http';

const PORT = process.env.PORT || 4200;

const server = createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'GET' && req.url === '/') {
    res.end(JSON.stringify({ name: 'konomi-signer-api', version: '1.0.0', endpoints: ['/health', '/'] }));
  } else if (req.method === 'GET' && req.url === '/health') {
    res.end(JSON.stringify({ status: 'ok', tool: 'konomi-signer' }));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: 'not found' }));
  }
});

server.listen(PORT, () => console.log('konomi-signer-api listening on', PORT));
