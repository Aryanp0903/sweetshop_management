import express, { Response } from 'express';
import { body, validationResult } from 'express-validator';
import Sweet from '../models/Sweet';
import { AuthRequest, authorizeAdmin } from '../middleware/auth';

const router = express.Router();

// POST /api/sweets/:id/purchase - Purchase a sweet (decrease quantity)
router.post(
  '/:id/purchase',
  [
    body('quantity')
      .isInt({ min: 1 })
      .withMessage('Quantity must be a positive integer')
  ],
  async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ message: 'Validation failed', errors: errors.array() });
        return;
      }

      const { id } = req.params;
      const { quantity } = req.body;

      const sweet = await Sweet.findById(id);
      if (!sweet) {
        res.status(404).json({ message: 'Sweet not found' });
        return;
      }

      if (sweet.quantity < quantity) {
        res.status(400).json({ 
          message: `Insufficient stock. Available: ${sweet.quantity}, Requested: ${quantity}` 
        });
        return;
      }

      sweet.quantity -= quantity;
      await sweet.save();

      res.status(200).json(sweet);
    } catch (error: any) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
);

// POST /api/sweets/:id/restock - Restock a sweet (increase quantity) - Admin only
router.post(
  '/:id/restock',
  authorizeAdmin,
  [
    body('quantity')
      .isInt({ min: 1 })
      .withMessage('Quantity must be a positive integer')
  ],
  async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ message: 'Validation failed', errors: errors.array() });
        return;
      }

      const { id } = req.params;
      const { quantity } = req.body;

      const sweet = await Sweet.findById(id);
      if (!sweet) {
        res.status(404).json({ message: 'Sweet not found' });
        return;
      }

      sweet.quantity += quantity;
      await sweet.save();

      res.status(200).json(sweet);
    } catch (error: any) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
);

export default router;

