const express = require('express');
const app = express();


app.use(express.json());

const members = [
  { id: 1, name: 'John Doe', email: 'john@gmail.com', status: 'active' },
  { id: 2, name: 'Bob Williams', email: 'bob@gmail.com', status: 'inactive' }
];

app.get('/', (req, res) => {
  res.send('<h1>Express Crash Course Practice Server</h1><p>Try /api/members</p>');
});

app.get('/api/members', (req, res) => {
  res.json(members);
});

app.get('/api/members/:id', (req, res) => {
  const found = members.some(member => member.id === parseInt(req.params.id));

  if (found) {
    res.json(members.filter(member => member.id === parseInt(req.params.id)));
  } else {
    
    res.status(400).json({ msg: `No member with the id of ${req.params.id}` });
  }
});


app.post('/api/members', (req, res) => {
  const newMember = {
    id: members.length + 1,
    name: req.body.name,
    email: req.body.email,
    status: 'active'
  };

  if (!newMember.name || !newMember.email) {
    return res.status(400).json({ msg: 'Please include a name and email' });
  }

  members.push(newMember);
  res.json(members);
});

const PORT = 8080; 
app.listen(PORT, () => console.log(`Express practice server started on port ${PORT}`));