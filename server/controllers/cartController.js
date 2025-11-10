const Cart = require('../models/Cart');

exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate('products.product');
    if (!cart) return res.json({ products: [] });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    if (!productId) return res.status(400).json({ message: 'productId required' });

    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      cart = new Cart({ user: req.user.id, products: [{ product: productId, quantity }] });
    } else {
      const idx = cart.products.findIndex(p => p.product.toString() === productId);
      if (idx > -1) {
        cart.products[idx].quantity += quantity;
      } else {
        cart.products.push({ product: productId, quantity });
      }
      cart.updatedAt = Date.now();
    }
    await cart.save();
    await cart.populate('products.product');
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    cart.products = cart.products.filter(p => p.product.toString() !== productId);
    cart.updatedAt = Date.now();
    await cart.save();
    await cart.populate('products.product');
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
