import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ProductList from './pages/ProductList';
import Cart from './pages/Cart';
import { ThemeProvider, createTheme, CssBaseline, AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f4f6f8',
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
    h1: {
      fontWeight: 700,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
        },
      },
    },
  },
});

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AppBar position="sticky" elevation={0} sx={{ backgroundColor: 'white', color: 'text.primary', borderBottom: '1px solid #e0e0e0' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <Typography variant="h6" component={Link} to="/" sx={{ flexGrow: 1, textDecoration: 'none', color: 'primary.main', fontWeight: 'bold', fontSize: '1.5rem' }}>
            LuxeMarket
          </Typography>
          <Button component={Link} to="/" color="inherit">Home</Button>
          <Button component={Link} to="/products" color="inherit">Products</Button>

          {user ? (
            <>
              <Typography variant="body1" sx={{ mx: 2, fontWeight: 'medium', color: 'primary.dark' }}>
                Hello, {user.username}
              </Typography>
              <Button onClick={handleLogout} color="secondary" variant="outlined" size="small">Logout</Button>
            </>
          ) : (
            <Button component={Link} to="/login" color="inherit">Login</Button>
          )}

          <Button component={Link} to="/cart" color="inherit" startIcon={<ShoppingCartIcon />}>Cart</Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

const Home = () => (
  <Box sx={{ textAlign: 'center', py: 10 }}>
    <Typography variant="h2" component="h1" gutterBottom sx={{ color: 'text.primary' }}>
      Welcome to <Box component="span" sx={{ color: 'primary.main' }}>LuxeMarket</Box>
    </Typography>
    <Typography variant="h5" color="text.secondary" paragraph sx={{ maxWidth: 600, mx: 'auto', mb: 4 }}>
      Experience the future of distributed e-commerce. Premium products, seamless shopping.
    </Typography>
    <Button variant="contained" size="large" component={Link} to="/products" sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}>
      Start Shopping
    </Button>
  </Box>
);

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Router>
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
              <Navbar />
              <Container component="main" maxWidth="lg" sx={{ flexGrow: 1, py: 4 }}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/products" element={<ProductList />} />
                  <Route path="/cart" element={<Cart />} />
                </Routes>
              </Container>
              <Box component="footer" sx={{ py: 3, px: 2, mt: 'auto', backgroundColor: 'white', textAlign: 'center', borderTop: '1px solid #e0e0e0' }}>
                <Typography variant="body2" color="text.secondary">
                  &copy; 2024 LuxeMarket Distributed Systems Demo
                </Typography>
              </Box>
            </Box>
          </Router>
        </ThemeProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
