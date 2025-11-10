import express from 'express';
import {
  getItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
  getDashboardStats,
  getCategories,
} from '../controllers/itemController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/dashboard/stats', protect, getDashboardStats);
router.get('/categories', protect, getCategories);
router.route('/').get(protect, getItems).post(protect, createItem);
router.route('/:id').get(protect, getItemById).put(protect, updateItem).delete(protect, admin, deleteItem);

export default router;

