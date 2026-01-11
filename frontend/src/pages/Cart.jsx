import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { orderApi } from '../api';
import { Box, Typography, Button, Paper, List, ListItem, ListItemText, ListItemAvatar, Avatar, Divider, IconButton } from '@mui/material';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const Cart = () => {
    const { cart, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleCheckout = async () => {
        if (!user) return alert('Please login to checkout');
        try {
            await orderApi.post('/', {
                userId: user.id,
                products: cart.map(item => ({ productId: item.id, quantity: item.quantity })),
                total
            });
            alert('Order placed successfully!');
            clearCart();
        } catch (err) {
            console.error(err);
            alert('Checkout failed');
        }
    };

    if (cart.length === 0) return (
        <Box sx={{ textAlign: 'center', py: 10 }}>
            <Typography variant="h4" gutterBottom>Your cart is empty</Typography>
            <Typography variant="body1" color="text.secondary">Start adding items to see them here.</Typography>
        </Box>
    );

    return (
        <Box sx={{ maxWidth: 800, mx: 'auto' }}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
                Shopping Cart
            </Typography>

            <Paper elevation={3} sx={{ borderRadius: 2, overflow: 'hidden' }}>
                <List sx={{ p: 0 }}>
                    {cart.map((item, index) => (
                        <React.Fragment key={item.id}>
                            <ListItem alignItems="flex-start" sx={{ py: 3 }}>
                                <ListItemAvatar sx={{ mr: 2 }}>
                                    <Avatar variant="rounded" sx={{ width: 60, height: 60, bgcolor: '#f5f5f5', fontSize: '1.5rem' }}>🛍️</Avatar>
                                </ListItemAvatar>
                                <ListItemText
                                    primary={<Typography variant="h6">{item.name}</Typography>}
                                    secondary={
                                        <Typography variant="body2" color="text.secondary">
                                            Price: ${item.price}
                                        </Typography>
                                    }
                                />
                                <Box sx={{ textAlign: 'right' }}>
                                    <Typography variant="body1" fontWeight="medium">Qty: {item.quantity}</Typography>
                                    <Typography variant="h6" color="primary" fontWeight="bold">${item.price * item.quantity}</Typography>
                                </Box>
                            </ListItem>
                            {index < cart.length - 1 && <Divider component="li" />}
                        </React.Fragment>
                    ))}
                </List>
                <Box sx={{ p: 3, bgcolor: '#fafafa', borderTop: '1px solid #eee', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box>
                        <Typography variant="body2" color="text.secondary">Total Amount</Typography>
                        <Typography variant="h4" fontWeight="bold">${total}</Typography>
                    </Box>
                    <Button
                        variant="contained"
                        size="large"
                        color="success"
                        onClick={handleCheckout}
                        endIcon={<ArrowForwardIcon />}
                        sx={{ px: 4, py: 1.5, borderRadius: 2 }}
                    >
                        Checkout Now
                    </Button>
                </Box>
            </Paper>
        </Box>
    );
};

export default Cart;
