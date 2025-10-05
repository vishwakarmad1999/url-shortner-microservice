require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const bodyParser = require("body-parser")

// Basic Configuration
const port = process.env.PORT || 3000;

const shortUrls = {}
let count = 0;

app.use(bodyParser.urlencoded({
  extended: false
}))

app.use(cors());

app.use('/public', express.static(`${process.cwd()}/public`));

app.get('/', function(req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

app.get("/api/shorturl/:shortUrl", function (req, res) {
  res.redirect(shortUrls[req.params.shortUrl])
}).post("/api/shorturl", function (req, res) {
  const {url} = req.body;
  if (URL.canParse(url) && (url.startsWith("http://") || url.startsWith("https://"))) {
    shortUrls[count] = url;
    res.json({
      original_url: url,
      short_url: count++,
    })
  } else {
    res.json({
      error: 'invalid url'
    })
  }
})

// Your first API endpoint
app.get('/api/hello', function(req, res) {
  res.json({ greeting: 'hello API' });
});

app.listen(port, function() {
  console.log(`Listening on port ${port}`);
});
