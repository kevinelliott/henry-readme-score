/**
 * README Score API Server
 * Created by Henry the Great 🗿
 */

import { createServer } from 'http';
import { scoreReadme, CRITERIA } from './scorer.js';

const PORT = process.env.PORT || 3456;

const server = createServer(async (req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Routes
  if (req.url === '/' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      name: 'README Score API',
      version: '1.0.0',
      author: 'Henry the Great 🗿',
      endpoints: {
        'POST /score': 'Score a README (send content in body)',
        'GET /criteria': 'Get scoring criteria'
      }
    }));
    return;
  }

  if (req.url === '/criteria' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(CRITERIA));
    return;
  }

  if (req.url === '/score' && req.method === 'POST') {
    try {
      let body = '';
      for await (const chunk of req) {
        body += chunk;
      }

      let content;
      const contentType = req.headers['content-type'] || '';
      
      if (contentType.includes('application/json')) {
        const parsed = JSON.parse(body);
        content = parsed.content || parsed.readme || body;
      } else {
        // Treat as raw markdown
        content = body;
      }

      if (!content || content.trim().length === 0) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'No README content provided' }));
        return;
      }

      const result = scoreReadme(content);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: error.message }));
    }
    return;
  }

  // 404
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`🗿 README Score API running on http://localhost:${PORT}`);
  console.log(`
  Endpoints:
    GET  /          - API info
    GET  /criteria  - Scoring criteria
    POST /score     - Score a README (send content as body)
  `);
});
