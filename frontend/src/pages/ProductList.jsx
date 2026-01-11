import React, { useEffect, useState, useContext } from 'react';
import { productApi } from '../api';
import { CartContext } from '../context/CartContext';
import { Grid, Card, CardMedia, CardContent, Typography, CardActions, Button, Box, Chip, Snackbar } from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const { data } = await productApi.get('/');
                setProducts(data);
            } catch (err) {
                console.error('Failed to fetch products', err);
            }
        };
        fetchProducts();
    }, []);

    const [snackbarOpen, setSnackbarOpen] = useState(false);

    const handleAddToCart = (product) => {
        addToCart(product);
        setSnackbarOpen(true);
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
                <Box sx={{ width: 4, height: 40, bgcolor: 'primary.main', mr: 2, borderRadius: 1 }} />
                <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold' }}>
                    Discover Products
                </Typography>
            </Box>

            {products.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" color="text.secondary">No products found. Is the backend running?</Typography>
                </Box>
            ) : (
                <Grid container spacing={4}>
                    {products.map((p) => (
                        <Grid item key={p.id} xs={12} sm={6} md={4} lg={3}>
                            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                                <Box sx={{ height: 200, bgcolor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Typography variant="h1">🛍️</Typography>
                                </Box>
                                <CardContent sx={{ flexGrow: 1 }}>
                                    <Typography gutterBottom variant="h6" component="div" noWrap>
                                        {p.name}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        display: '-webkit-box',
                                        WebkitLineClamp: 3,
                                        WebkitBoxOrient: 'vertical',
                                        mb: 2
                                    }}>
                                        {p.description}
                                    </Typography>
                                    <Typography variant="h5" color="primary" fontWeight="bold">
                                        ${p.price}
                                    </Typography>
                                </CardContent>
                                <CardActions sx={{ p: 2, pt: 0 }}>
                                    <Button
                                        size="large"
                                        variant="contained"
                                        fullWidth
                                        startIcon={<AddShoppingCartIcon />}
                                        onClick={() => handleAddToCart(p)}
                                    >
                                        Add to Cart
                                    </Button>
                                </CardActions>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={3000}
                onClose={() => setSnackbarOpen(false)}
                message="Added to cart"
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            />
        </Box>
    );
};

export default ProductList;
