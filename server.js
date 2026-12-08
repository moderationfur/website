const express = require('express');
   const path = require('path');
 
const app = express();
   app.use(require('./oauth'));

app.get('/healthz', (req, res) => res.sendFile(path.join(__dirname, 'Health.html')));
 
app.get('/', (req, res) => {
  res.type('text/plain').send('Temporary');
});

app.listen(process.env.PORT || 10000, () => console.log('The site has started succsessfully'));
