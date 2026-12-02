require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const { connectDB, getDbStatus } = require('./config/db');
const { ensureCollectionsAndIndexes, seedDatabase } = require('./services/dbInit');

const authRoutes = require('./routes/authRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const adminRoutes = require('./routes/adminRoutes');
const adbmsRoutes = require('./routes/adbmsRoutes');

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', async (req, res) => {
  res.json({
    success: true,
    status: 'OK',
    timestamp: new Date().toISOString(),
    database: getDbStatus(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/adbms', adbmsRoutes);

// SPA fallback for frontend routes
app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.use((err, req, res, next) => {
  console.error('[Server Error]', err);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

async function start() {
  try {
    await connectDB();
    const initResult = await ensureCollectionsAndIndexes();
    console.log('[DB Init] Verified collections:', initResult.allCollections.join(', '));

    if (process.env.AUTO_SEED_ON_EMPTY !== 'false') {
      const seedRes = await seedDatabase({ force: false });
      if (seedRes.seeded) {
        console.log('[DB Seed] Sample data inserted:', JSON.stringify(seedRes.counts));
      } else {
        console.log('[DB Seed] Existing data preserved.');
      }
    }

    app.listen(PORT, () => {
      console.log(`[Server] Online Shopping ADBMS System running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('[Startup Failed] Could not connect to local MongoDB at', process.env.MONGODB_URI);
    console.error('Make sure MongoDB Community Server is installed and running on 127.0.0.1:27017.');
    process.exit(1);
  }
}

start();
