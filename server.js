const express = require('express');
   const path = require('path');
 
const app = express();


app.use((req, res, next) => {
  if (req.hostname !== 'dashboard.moderationfur.xyz') return next();

  if (req.path === '/') {
    return res.type('text/plain').send('Temporary');

  if (req.path === '/really??') {
    return res.type('text/plain').send('U.S. Department of the Treasury’s Office of Foreign Assets Control (“OFAC”)');

  next(); 
});

app.use((req, res, next) => {
  if (req.hostname !== 'fuzzies.moderationfur.xyz') return next();

  if (req.path === '/') {
    return res.type('text/plain').send('Temporary');

  next(); 
});

app.listen(process.env.PORT || 10000, () => console.log('The site has started succsessfully'));
