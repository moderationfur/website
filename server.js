const express = require('express');
   const path = require('path');
 
const app = express();


app.get('/healthz', (req, res) => res.sendFile(path.join(__dirname, 'Health.html')));
 
app.get('/', (req, res) => {
  res.type('text/plain').send('Temporary');
});

app.get('/ofac', (req, res) => {
  res.type('text/plain').send('U.S. Department of the Treasury’s Office of Foreign Assets Control (“OFAC”)');
});

app.use((req, res, next) => {
  if (req.hostname !== 'fuzzies.moderationfur.xyz') return next();

  if (req.path === '/') {
    return res.type('text/plain').send('Temporary');

  next(); 
});

app.listen(process.env.PORT || 10000, () => console.log('The site has started succsessfully'));
