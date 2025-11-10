import Item from '../models/Item.js';

// @desc    Get all items
// @route   GET /api/items
// @access  Private
export const getItems = async (req, res) => {
  try {
    const { search, category, lowStock } = req.query;
    let query = {};

    // Search by name, description, or category
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
      ];
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter low stock items
    if (lowStock === 'true') {
      query.$expr = {
        $lt: ['$quantity', '$lowStockThreshold'],
      };
    }

    const items = await Item.find(query).populate('createdBy', 'name email').sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single item
// @route   GET /api/items/:id
// @access  Private
export const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate('createdBy', 'name email');

    if (item) {
      res.json(item);
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new item
// @route   POST /api/items
// @access  Private
export const createItem = async (req, res) => {
  try {
    const { name, description, category, quantity, price, lowStockThreshold, image } = req.body;

    const item = await Item.create({
      name,
      description,
      category,
      quantity,
      price,
      lowStockThreshold: lowStockThreshold || 10,
      image: image || '',
      createdBy: req.user._id,
    });

    const populatedItem = await Item.findById(item._id).populate('createdBy', 'name email');
    res.status(201).json(populatedItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update item
// @route   PUT /api/items/:id
// @access  Private
export const updateItem = async (req, res) => {
  try {
    const { name, description, category, quantity, price, lowStockThreshold, image } = req.body;

    const item = await Item.findById(req.params.id);

    if (item) {
      item.name = name || item.name;
      item.description = description !== undefined ? description : item.description;
      item.category = category || item.category;
      item.quantity = quantity !== undefined ? quantity : item.quantity;
      item.price = price !== undefined ? price : item.price;
      item.lowStockThreshold = lowStockThreshold !== undefined ? lowStockThreshold : item.lowStockThreshold;
      item.image = image !== undefined ? image : item.image;

      const updatedItem = await item.save();
      const populatedItem = await Item.findById(updatedItem._id).populate('createdBy', 'name email');
      res.json(populatedItem);
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete item
// @route   DELETE /api/items/:id
// @access  Private (Admin only)
export const deleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (item) {
      await Item.deleteOne({ _id: item._id });
      res.json({ message: 'Item removed' });
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get dashboard statistics
// @route   GET /api/items/dashboard/stats
// @access  Private
export const getDashboardStats = async (req, res) => {
  try {
    const totalItems = await Item.countDocuments();
    const totalCategories = await Item.distinct('category').then(cats => cats.length);
    const lowStockItems = await Item.countDocuments({
      $expr: {
        $lt: ['$quantity', '$lowStockThreshold'],
      },
    });
    const outOfStockItems = await Item.countDocuments({ quantity: 0 });
    const totalValue = await Item.aggregate([
      {
        $project: {
          value: { $multiply: ['$quantity', '$price'] },
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$value' },
        },
      },
    ]);

    res.json({
      totalItems,
      totalCategories,
      lowStockItems,
      outOfStockItems,
      totalValue: totalValue[0]?.total || 0,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all categories
// @route   GET /api/items/categories
// @access  Private
export const getCategories = async (req, res) => {
  try {
    const categories = await Item.distinct('category');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

