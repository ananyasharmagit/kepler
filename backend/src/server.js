import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Basic test route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      node: 'ok',
      database: 'not_connected_yet',
    },
  });
});

app.listen(PORT, () => {
  console.log(`KEPLER backend running on http://localhost:${PORT}`);
});