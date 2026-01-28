const Order = require('../models/Order');


exports.createOrder = async (req, res) => {
  try {
    const { items, total } = req.body;

    
    if (!items || items.length === 0 || !total) {
      return res.status(400).json({
        success: false,
        message: 'Items and total are required',
      });
    }

    const order = await Order.create({
      customer: req.user.id,
      items: items.map(item => ({
        productId: item._id,  
        quantity: item.quantity,
        price: item.price,
      })),
      total,
      status: 'pending',
    });

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      orderId: order._id,
    });
  } catch (error) {
    console.error('CREATE ORDER ERROR:', error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user.id })
      .populate('items.productId', 'name price image')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders',
    });
  }
};
