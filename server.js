const express = require('express');
const path = require('path');

const app = express();

app.use((req, res, next) => {
  if (req.hostname !== 'ebus.moderationfur.xyz') return next();

  if (req.path === '/') {
    return res.sendFile(path.join(__dirname, 'ebus.html'));
  }

  if (req.path === '/science10%2Flesson.archive=&sap90ewo3') {
    return res.sendFile(path.join(__dirname, 'S10Initialproject.html'));
  }

  next();
});

app.use((req, res, next) => {
  if (req.hostname !== 'redirect.moderationfur.xyz') return next();

  if (req.path === '/') {
    return res.sendFile(path.join(__dirname, 'redirect.html'));
  }

  if (req.path === '/the-recruit') {
    return res.redirect('https://www.lookmovie2.to/shows/play/1705787513-the-recruit-2022#S1-E1-204971');
  }

  if (req.path === '/ebus%2Faol') {
    return res.redirect('https://mail.aol.com/f/folders/1');
  }

  if (req.path === '/ebus%2Fportal') {
    return res.redirect('https://my.ebus.ca/studentportal/studentportal.php');
  }

  if (req.path === '/ebus%2Fm365') {
    return res.redirect('https://sd91can-my.sharepoint.com');
  }

  next();
});

app.listen(process.env.PORT || 10000, () => console.log('The site has started succsessfully'));
