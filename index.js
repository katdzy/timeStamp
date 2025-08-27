var express = require('express');
var app = express();

var cors = require('cors');
app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static('public'));

app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

app.get("/api/hello", function (req, res) {
  res.json({ greeting: 'hello API' });
});

app.get("/api/:date?", function (req, res) {
  let date = req.params.date;
  let unixFormat, utcFormat, dateObj;

  let isUnix = /^\d+$/.test(date);

  if (!date) {
    dateObj = new Date();
  } else if (date && isUnix) {
    unixFormat = parseInt(date);
    dateObj = new Date(unixFormat);
  } else if (date && !isUnix) {
    dateObj = new Date(date);
  }

  if (dateObj.toString() === "Invalid Date") {
    res.json({ error: "Invalid Date" });
    return;
  }

  unixFormat = dateObj.getTime();
  utcFormat = dateObj.toUTCString();

  res.json({
    unix: unixFormat,
    utc: utcFormat
  });
});

var listener = app.listen(process.env.PORT || 3001, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
