const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});


app.get('/api/helloworld', (req, res) => {
  setTimeout(() => {
    res.json({ message: 'Hello, World!' });
  }, Math.random() * 500);
});

app.post('/api/data', (req, res) => {
  const data = req.body;

  setTimeout(() => {
    res.status(201).json({ received: data });
  }, Math.random() * 800);
  
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

app.get('/api/data', (req, res) => {
  res.json({ message: 'This is a JSON response', status: 'success' });
});