import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { 
  ShoppingBag, 
  Send, 
  MessageSquare, 
  Bell, 
  Database, 
  Layers, 
  Lock, 
  Mail, 
  User, 
  LogOut, 
  Plus, 
  RefreshCw, 
  Settings,
  Sparkles
} from 'lucide-react';

const BACKEND_URL = 'http://localhost:5000';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('training_token') || null);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('training_user')) || null);
  
  // Auth Form State
  const [authMode, setAuthMode] = useState('login'); // login | signup
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Sandbox Data State
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchMethod, setFetchMethod] = useState('REST'); // REST | GraphQL

  // Product Form State
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodCategory, setProdCategory] = useState('Food');
  const [prodDesc, setProdDesc] = useState('');

  // Socket.io Real-time Chat & Notifications State
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [liveNotification, setLiveNotification] = useState(null);

  const socketRef = useRef(null);
  const chatBottomRef = useRef(null);

  // 1. WebSocket connection setup
  useEffect(() => {
    socketRef.current = io(BACKEND_URL);

    socketRef.current.on('chat-message', (msg) => {
      setChatMessages((prev) => [...prev, msg]);
    });

    socketRef.current.on('notification', (data) => {
      setLiveNotification(data);
      // Auto-dismiss notification after 5 seconds
      setTimeout(() => setLiveNotification(null), 5000);
      // Re-fetch products to display new catalog
      loadCatalog();
    });

    return () => {
      socketRef.current.disconnect();
    };
  }, []);

  // 2. Fetch Catalog (supports REST and GraphQL)
  const loadCatalog = async (method = fetchMethod) => {
    setLoading(true);
    try {
      if (method === 'REST') {
        const res = await fetch(`${BACKEND_URL}/api/products`);
        const data = await res.json();
        setProducts(data);
      } else {
        // Apollo GraphQL Query (Level 3 Task 3)
        const gqlQuery = {
          query: `
            query GetProducts {
              products {
                id
                name
                price
                description
                category
              }
            }
          `
        };
        const res = await fetch(`${BACKEND_URL}/graphql`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(gqlQuery)
        });
        const responseData = await res.json();
        setProducts(responseData.data.products);
      }
    } catch (err) {
      console.error('Error loading products catalog:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCatalog();
  }, [fetchMethod]);

  // Scroll chat window to bottom
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  // Handle Authentication (Login / Signup)
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');

    try {
      if (authMode === 'signup') {
        const res = await fetch(`${BACKEND_URL}/api/auth/signup`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Registration failed');

        // Automatically switch to login on success
        setAuthMode('login');
        setPassword('');
        alert('Account created successfully! Please log in now.');
      } else {
        const res = await fetch(`${BACKEND_URL}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Login failed');

        // Store session token securely
        localStorage.setItem('training_token', data.token);
        localStorage.setItem('training_user', JSON.stringify(data.user));
        setToken(data.token);
        setUser(data.user);
      }
    } catch (err) {
      setAuthError(err.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('training_token');
    localStorage.removeItem('training_user');
    setToken(null);
    setUser(null);
  };

  // Add Product REST or GraphQL
  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!prodName || !prodPrice) return;

    try {
      if (fetchMethod === 'REST') {
        const res = await fetch(`${BACKEND_URL}/api/products`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            name: prodName,
            price: parseFloat(prodPrice),
            category: prodCategory,
            description: prodDesc
          })
        });

        if (!res.ok) {
          const data = await res.json();
          alert(data.error || 'Failed to add product');
          return;
        }
      } else {
        // Apollo GraphQL Mutation (Level 3 Task 3)
        const gqlMutation = {
          query: `
            mutation CreateProduct($name: String!, $price: Float!, $desc: String, $cat: String!) {
              createProduct(name: $name, price: $price, description: $desc, category: $cat) {
                id
                name
                price
              }
            }
          `,
          variables: {
            name: prodName,
            price: parseFloat(prodPrice),
            desc: prodDesc,
            cat: prodCategory
          }
        };

        const res = await fetch(`${BACKEND_URL}/graphql`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(gqlMutation)
        });

        const data = await res.json();
        if (data.errors) {
          alert(data.errors[0].message);
          return;
        }
      }

      // Reset Form fields
      setProdName('');
      setProdPrice('');
      setProdDesc('');
      loadCatalog();
    } catch (err) {
      console.error('Error adding product:', err);
    }
  };

  // Delete Product REST (Admin only)
  const handleDeleteProduct = async (id) => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/products/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Failed to delete product');
        return;
      }
      loadCatalog();
    } catch (err) {
      console.error('Error deleting product:', err);
    }
  };

  // Send Socket.io Chat message (Level 3 Task 2)
  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    socketRef.current.emit('chat-message', {
      sender: user ? user.name : 'Guest User',
      text: chatInput.trim()
    });

    setChatInput('');
  };

  return (
    <div style={{ flex: 1 }}>
      {/* 1. AUTHENTICATION MODULE (Level 2 Task 2) */}
      {!token ? (
        <div className="auth-card">
          <div style={{ textAlign: 'center', marginBottom: 30 }}>
            <div className="logo-circle" style={{ margin: '0 auto 12px auto' }}>
              <Lock size={20} color="white" />
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Full-Stack Sandbox</h2>
            <p style={{ fontSize: '0.88rem', color: '#666', marginTop: 4 }}>
              Sign up or log in to access the sandbox
            </p>
          </div>

          <form onSubmit={handleAuthSubmit}>
            {authMode === 'signup' && (
              <div className="form-input-group">
                <label className="form-label">Full Name</label>
                <div className="form-input-wrapper">
                  <User size={18} className="form-input-icon" />
                  <input 
                    type="text" 
                    className="form-input" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    placeholder="John Doe"
                    required
                  />
                </div>
              </div>
            )}

            <div className="form-input-group">
              <label className="form-label">Email Address</label>
              <div className="form-input-wrapper">
                <Mail size={18} className="form-input-icon" />
                <input 
                  type="email" 
                  className="form-input" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  placeholder="name@company.com"
                  required
                />
              </div>
            </div>

            <div className="form-input-group" style={{ marginBottom: 24 }}>
              <label className="form-label">Password</label>
              <div className="form-input-wrapper">
                <Lock size={18} className="form-input-icon" />
                <input 
                  type="password" 
                  className="form-input" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {authError && (
              <p style={{ color: '#D31E00', fontSize: '0.8rem', fontWeight: 600, marginBottom: 16, textAlign: 'center' }}>
                ⚠️ {authError}
              </p>
            )}

            <button type="submit" className="button-primary">
              {authMode === 'login' ? 'Log In' : 'Sign Up'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 20 }}>
            <p style={{ fontSize: '0.85rem', color: '#666' }}>
              {authMode === 'login' ? "Don't have an account?" : "Already have an account?"}{' '}
              <button 
                onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                style={{ background: 'none', border: 'none', color: '#D31E00', fontWeight: 700, cursor: 'pointer' }}
              >
                {authMode === 'login' ? 'Sign Up' : 'Log In'}
              </button>
            </p>
          </div>
        </div>
      ) : (
        /* 2. FULL DASHBOARD VIEW (Level 2 & 3 Combined) */
        <div className="dashboard-container">
          
          {/* Header block with Live Notifications */}
          <div className="premium-header">
            <div className="brand-section">
              <div className="logo-circle">
                <Sparkles size={20} color="white" />
              </div>
              <div>
                <h1 className="brand-title">Full-Stack Sandbox</h1>
                <p className="brand-sub">Unified Learning Hub • Level 1, 2, & 3</p>
              </div>
            </div>

            {/* Live notification message overlay */}
            {liveNotification && (
              <div style={{ backgroundColor: '#E8F5E9', border: '1px solid #C8E6C9', padding: '10px 16px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Bell size={16} color="#2E7D32" />
                <span style={{ fontSize: '0.85rem', fontWeight: 650, color: '#2E7D32' }}>{liveNotification.message}</span>
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div className="user-badge-header">
                <User size={16} color="#D31E00" />
                <span className="user-badge-text">{user?.name} ({user?.role})</span>
              </div>
              <button onClick={handleLogout} className="button-secondary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <LogOut size={16} /> Log Out
              </button>
            </div>
          </div>

          <div className="grid-3">
            {/* COLUMN 1: CRUD & API settings */}
            <div style={{ display: 'flex', flexspan: 1, flexDirection: 'column', gap: 25 }}>
              
              {/* Product Creation Card */}
              <div className="dashboard-card">
                <div className="dashboard-card-title">
                  <span>🆕 Create Product</span>
                  <span className="badge badge-red">CRUD API</span>
                </div>
                <form onSubmit={handleAddProduct}>
                  <div className="form-input-group">
                    <label className="form-label">Product Name</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      style={{ paddingLeft: 16 }} 
                      placeholder="e.g. Classic Shawarma"
                      value={prodName}
                      onChange={(e) => setProdName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-input-group">
                    <label className="form-label">Price (RWF)</label>
                    <input 
                      type="number" 
                      className="form-input" 
                      style={{ paddingLeft: 16 }} 
                      placeholder="e.g. 4500"
                      value={prodPrice}
                      onChange={(e) => setProdPrice(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-input-group">
                    <label className="form-label">Category</label>
                    <select 
                      className="form-input" 
                      style={{ paddingLeft: 16 }}
                      value={prodCategory}
                      onChange={(e) => setProdCategory(e.target.value)}
                    >
                      <option value="Food">Food</option>
                      <option value="Drinks">Drinks</option>
                      <option value="Combo">Combo</option>
                    </select>
                  </div>
                  <div className="form-input-group" style={{ marginBottom: 20 }}>
                    <label className="form-label">Description</label>
                    <textarea 
                      className="form-input" 
                      style={{ paddingLeft: 16, height: 75, paddingTop: 10 }} 
                      placeholder="Product details..."
                      value={prodDesc}
                      onChange={(e) => setProdDesc(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="button-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                    <Plus size={18} /> Add to Catalog
                  </button>
                </form>
              </div>

              {/* API Fetch Settings Card */}
              <div className="dashboard-card">
                <div className="dashboard-card-title">
                  <span>⚙️ API Protocol Settings</span>
                  <span className="badge badge-blue">REST vs GraphQL</span>
                </div>
                <p style={{ fontSize: '0.8rem', color: '#666', lineHeight: 1.4, marginBottom: 16 }}>
                  Directly toggle between **REST API** routes and **GraphQL Apollo** queries. Observes instant live data format swap!
                </p>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button 
                    onClick={() => setFetchMethod('REST')} 
                    className="button-primary" 
                    style={{ flex: 1, background: fetchMethod === 'REST' ? undefined : '#F5F5F5', color: fetchMethod === 'REST' ? 'white' : '#333', boxShadow: fetchMethod === 'REST' ? undefined : 'none' }}
                  >
                    <Database size={16} style={{ display: 'inline', marginRight: 6 }} /> REST
                  </button>
                  <button 
                    onClick={() => setFetchMethod('GraphQL')} 
                    className="button-primary" 
                    style={{ flex: 1, background: fetchMethod === 'GraphQL' ? undefined : '#F5F5F5', color: fetchMethod === 'GraphQL' ? 'white' : '#333', boxShadow: fetchMethod === 'GraphQL' ? undefined : 'none' }}
                  >
                    <Layers size={16} style={{ display: 'inline', marginRight: 6 }} /> GraphQL
                  </button>
                </div>
              </div>
            </div>

            {/* COLUMN 2: Catalog list and Bidirectional Socket.io Chat */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 25 }}>
              
              {/* Product Catalog Display */}
              <div className="dashboard-card" style={{ flex: 1 }}>
                <div className="dashboard-card-title">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <ShoppingBag size={20} color="#D31E00" />
                    <span>Dynamic Product Catalog ({products.length})</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="badge badge-green">Protocol: {fetchMethod}</span>
                    <button onClick={() => loadCatalog()} className="button-secondary" style={{ width: 34, height: 34, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <RefreshCw size={14} />
                    </button>
                  </div>
                </div>

                <div className="catalog-list">
                  {loading ? (
                    <div style={{ textAlign: 'center', padding: '60px 0', color: '#666' }}>
                      <RefreshCw size={24} style={{ animation: 'spin 1.5s linear infinite', margin: '0 auto 12px auto', display: 'block' }} />
                      Loading catalog via {fetchMethod}...
                    </div>
                  ) : products.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
                      Catalog is empty. Use the form on the left to add items!
                    </div>
                  ) : (
                    products.map((p) => (
                      <div key={p.id} className="catalog-item">
                        <div>
                          <span className="badge badge-red" style={{ fontSize: '0.65rem' }}>{p.category}</span>
                          <h4 className="catalog-name" style={{ marginTop: 6 }}>{p.name}</h4>
                          <p className="catalog-desc">{p.description || 'No description provided.'}</p>
                        </div>
                        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                          <span className="catalog-price">{parseFloat(p.price).toLocaleString()} RWF</span>
                          {user?.role === 'admin' && (
                            <button 
                              onClick={() => handleDeleteProduct(p.id)}
                              style={{ background: 'none', border: 'none', color: '#D31E00', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Socket.io Bidirectional Chat Widget (Level 3 Task 2) */}
              <div className="dashboard-card">
                <div className="dashboard-card-title">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <MessageSquare size={20} color="#D31E00" />
                    <span>Real-time Chat Sandbox (WebSockets)</span>
                  </div>
                  <span className="badge badge-green">Live Connection</span>
                </div>

                <div className="chat-window">
                  {chatMessages.length === 0 && (
                    <div style={{ textAlign: 'center', margin: 'auto', color: '#888', fontSize: '0.85rem' }}>
                      No messages yet. Send a message to start live chat!
                    </div>
                  )}
                  {chatMessages.map((msg, idx) => {
                    const isSelf = msg.sender === (user ? user.name : 'Guest User');
                    return (
                      <div 
                        key={idx} 
                        className={`chat-bubble ${isSelf ? 'chat-bubble-self' : 'chat-bubble-other'}`}
                      >
                        <span style={{ fontSize: '0.7rem', fontWeight: 700, display: 'block', marginBottom: 4, opacity: 0.9 }}>
                          {msg.sender}
                        </span>
                        <p>{msg.text}</p>
                        <span className="chat-meta">{msg.time}</span>
                      </div>
                    );
                  })}
                  <div ref={chatBottomRef} />
                </div>

                <form onSubmit={handleSendChat} style={{ display: 'flex', gap: 10 }}>
                  <input 
                    type="text" 
                    className="form-input" 
                    style={{ flex: 1, paddingLeft: 16 }}
                    placeholder="Type a real-time message..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    required
                  />
                  <button type="submit" className="button-primary" style={{ width: 48, height: 48, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Send size={18} />
                  </button>
                </form>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
