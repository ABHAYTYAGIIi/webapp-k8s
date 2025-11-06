import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Mongoose deprecation fix
mongoose.set('strictQuery', true);

// MongoDB connection
const mongoURL = process.env.MONGO_URL || 'mongodb://mongo-service:27017/myapp';
mongoose.connect(mongoURL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

// Schema & model
const ItemSchema = new mongoose.Schema({
  name: String,
  quantity: Number
});
const Item = mongoose.model('Item', ItemSchema);

// API routes
app.get('/api/items', async (req,res) => {
  const items = await Item.find();
  res.json(items);
});

app.post('/api/items', async (req,res) => {
  const newItem = new Item(req.body);
  await newItem.save();
  res.json(newItem);
});

// Healthcheck
app.get('/healthz', (req,res) => res.sendStatus(200));

app.listen(3000, () => console.log('Backend running on port 3000'));

