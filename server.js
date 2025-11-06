const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./models/User');

const app = express();
app.use(express.json());
app.use(cors());

// 🔗 MongoDB bağlantısı
mongoose.connect('mongodb+srv://rochen:salambaku@cluster0.z5pma.mongodb.net/?appName=Cluster0')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// ✅ 1. Bütün userləri gətir
app.get('/users', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// ✅ 2. Yeni user əlavə et
app.post('/users', async (req, res) => {
  const newUser = new User(req.body);
  await newUser.save();
  res.json(newUser);
});

// ✅ 3. User sil
app.delete('/users/:id', async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'User silindi' });
});

app.listen(5000, () => console.log('Server 5000 portunda işləyir 🚀'));
