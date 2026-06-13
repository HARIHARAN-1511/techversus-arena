const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// CORS: read allowed origin from env, fall back to "*"
const allowedOrigin = process.env.FRONTEND_URL || '*';
app.use(cors({
  origin: allowedOrigin,
  methods: ['GET', 'POST'],
  credentials: true,
}));

// Parse JSON bodies
app.use(express.json());

// Mount debate routes
const debateRoutes = require('./routes/debate');
app.use('/api/debate', debateRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'TechVersus Arena API is running ⚔️' });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n⚔️  TechVersus Arena backend running on http://localhost:${PORT}`);
  console.log(`   CORS origin: ${allowedOrigin}`);
  console.log(`   Health check: http://localhost:${PORT}/api/health\n`);
});
