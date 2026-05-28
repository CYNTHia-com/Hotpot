import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { run, query, get } from './db.js';

const JWT_SECRET = 'TRAINING_SECRET_PHRASE_KEY_8892';

const app = express();
const httpServer = http.createServer(app);

// Enable socket.io support (Level 3 Task 2 WebSockets)
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

// --- JWT AUTH MIDDLEWARES ---
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Access token required' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token' });
    req.user = user;
    next();
  });
}

function requireRole(role) {
  return (req, res, next) => {
    if (!req.user || req.user.role !== role) {
      return res.status(403).json({ error: 'Access forbidden: Insufficient privileges' });
    }
    next();
  };
}

// --- AUTHENTICATION API ROUTES (Level 2 Task 2) ---
app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email and password are required' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await run(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'user')",
      [name, email, hashedPassword]
    );
    res.status(201).json({ id: result.id, message: 'User registered successfully!' });
  } catch (err) {
    if (err.message.includes('UNIQUE')) {
      res.status(400).json({ error: 'Email address already exists' });
    } else {
      res.status(500).json({ error: err.message });
    }
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    const user = await get("SELECT * FROM users WHERE email = ?", [email]);
    if (!user) return res.status(400).json({ error: 'User does not exist' });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(400).json({ error: 'Incorrect password' });

    const token = jwt.sign({ id: user.id, name: user.name, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '2h' });
    res.json({ token, user: { name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- REST PRODUCT CRUD ENDPOINTS (Level 1 Task 2 & Level 2 Task 3) ---
app.get('/api/products', async (req, res) => {
  try {
    const products = await query("SELECT * FROM products");
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = await get("SELECT * FROM products WHERE id = ?", [req.params.id]);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/products', authenticateToken, async (req, res) => {
  const { name, price, description, category } = req.body;
  if (!name || price == null || !category) {
    return res.status(400).json({ error: 'Product name, price and category are required' });
  }

  try {
    const result = await run(
      "INSERT INTO products (name, price, description, category) VALUES (?, ?, ?, ?)",
      [name, parseFloat(price), description || '', category]
    );
    const newProduct = { id: result.id, name, price, description, category };

    // Emit live WebSockets alert to all clients (Level 3 Task 2)
    io.emit('notification', {
      type: 'PRODUCT_CREATED',
      message: `New product added: ${name}`,
      product: newProduct
    });

    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/products/:id', authenticateToken, async (req, res) => {
  const { name, price, description, category } = req.body;
  try {
    const existing = await get("SELECT * FROM products WHERE id = ?", [req.params.id]);
    if (!existing) return res.status(404).json({ error: 'Product not found' });

    await run(
      "UPDATE products SET name = ?, price = ?, description = ?, category = ? WHERE id = ?",
      [name || existing.name, price != null ? parseFloat(price) : existing.price, description || existing.description, category || existing.category, req.params.id]
    );

    const updated = { id: req.params.id, name, price, description, category };
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/products/:id', authenticateToken, requireRole('admin'), async (req, res) => {
  try {
    const existing = await get("SELECT * FROM products WHERE id = ?", [req.params.id]);
    if (!existing) return res.status(404).json({ error: 'Product not found' });

    await run("DELETE FROM products WHERE id = ?", [req.params.id]);
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- APOLLO GRAPHQL INTEGRATION (Level 3 Task 3) ---
const typeDefs = `#graphql
  type Product {
    id: ID!
    name: String!
    price: Float!
    description: String
    category: String!
  }

  type Query {
    products: [Product]
    product(id: ID!): Product
  }

  type Mutation {
    createProduct(name: String!, price: Float!, description: String, category: String!): Product
    deleteProduct(id: ID!): String
  }
`;

const resolvers = {
  Query: {
    products: async () => {
      return await query("SELECT * FROM products");
    },
    product: async (_, { id }) => {
      return await get("SELECT * FROM products WHERE id = ?", [id]);
    }
  },
  Mutation: {
    createProduct: async (_, { name, price, description, category }) => {
      const result = await run(
        "INSERT INTO products (name, price, description, category) VALUES (?, ?, ?, ?)",
        [name, price, description || '', category]
      );
      return { id: result.id, name, price, description, category };
    },
    deleteProduct: async (_, { id }) => {
      await run("DELETE FROM products WHERE id = ?", [id]);
      return `Product ${id} deleted successfully.`;
    }
  }
};

const apolloServer = new ApolloServer({ typeDefs, resolvers });
await apolloServer.start();

// Mount GraphQL Apollo middleware
app.use('/graphql', expressMiddleware(apolloServer));

// --- WEBSOCKETS BIDIRECTIONAL REAL-TIME CHAT EVENTS (Level 3 Task 2) ---
io.on('connection', (socket) => {
  console.log('New WebSocket client connected:', socket.id);

  // Broadcast messages received from any client
  socket.on('chat-message', (data) => {
    console.log('Chat message received:', data);
    io.emit('chat-message', {
      sender: data.sender || 'Anonymous',
      text: data.text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  });

  socket.on('disconnect', () => {
    console.log('WebSocket client disconnected:', socket.id);
  });
});

// Start unified server
const PORT = 5000;
httpServer.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 Unified Training Sandbox Server online at http://localhost:${PORT}`);
  console.log(`👉 REST Products API: http://localhost:${PORT}/api/products`);
  console.log(`👉 GraphQL Apollo Endpoint: http://localhost:${PORT}/graphql`);
  console.log(`👉 Socket.io WebSockets active on PORT:${PORT}`);
  console.log(`=======================================================`);
});
