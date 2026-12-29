const http = require('http');

const PORT = 5000;
let items = [{ id: 1, name: 'Notebook' }];

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  if (req.url === '/items' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify(items));
  } else if (req.url === '/items' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      const newItem = JSON.parse(body);
      newItem.id = items.length + 1;
      items.push(newItem);
      res.writeHead(201);
      res.end(JSON.stringify({ message: 'Item added', item: newItem }));
    });
  } else if (req.url.startsWith('/items/') && req.method === 'PUT') {
    const id = parseInt(req.url.split('/')[2]);
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      const data = JSON.parse(body);
      const item = items.find(i => i.id === id);
      if (item) {
        item.name = data.name;
        res.writeHead(200);
        res.end(JSON.stringify({ message: 'Item updated', item }));
      } else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: 'Item not found' }));
      }
    });
  } else if (req.url.startsWith('/items/') && req.method === 'DELETE') {
    const id = parseInt(req.url.split('/')[2]);
    items = items.filter(i => i.id !== id);
    res.writeHead(200);
    res.end(JSON.stringify({ message: `Item ${id} deleted` }));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ message: 'Route not found' }));
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});