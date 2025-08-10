const express = require('express');
const mongoose = require('mongoose');
const ShortUrl = require('./models/shortUrl');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// mongoose.connect('mongodb://127.0.0.1:27017/urlshortener', {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// });

mongoose.connect('mongodb://127.0.0.1:27017/urlshortener')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));


// API routes
app.get('/api/shortUrls', async (req, res) => {
  const shortUrls = await ShortUrl.find();
  res.json(shortUrls);
});

app.post('/api/shortUrls', async (req, res) => {
  await ShortUrl.create({ full: req.body.fullUrl });
  res.status(201).json({ message: 'Short URL created' });
});

// Redirect route
app.get('/:shortUrl', async (req, res) => {
  const shortUrl = await ShortUrl.findOne({ short: req.params.shortUrl });
  if (!shortUrl) return res.sendStatus(404);

  shortUrl.clicks++;
  await shortUrl.save();

  res.redirect(shortUrl.full);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
