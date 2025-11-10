const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, cartController.getCart);
router.post('/', auth, cartController.addToCart); // body: { productId, quantity }
router.delete('/:productId', auth, cartController.removeFromCart);

module.exports = router;
