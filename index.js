import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import router from './routes/book_routes.js';
import carouter from './routes/category_routes.js';
import lorouter from './routes/user_routes.js'; 
dotenv.config();

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Bienvenue dans notre api');
});

app.use('/api/users', lorouter);
app.use('/api/books', router);
app.use('/api/categories', carouter);

mongoose
  .connect(process.env.DB_URL)
  .then(() => console.log('DB CONNECTED'))
  .catch((error) => console.error('ERROR MONGODB', error));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});