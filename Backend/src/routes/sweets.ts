import express, { Response } from 'express';
import { body, validationResult, query } from 'express-validator';
import Sweet from '../models/Sweet';
import { AuthRequest, authorizeAdmin } from '../middleware/auth';

const router = express.Router();

// POST /api/sweets - Add a new sweet
router.post(
  '/',
  [
    body('name')
      .trim()
      .notEmpty()
      .withMessage('Sweet name is required')
      .isLength({ max: 100 })
      .withMessage('Sweet name cannot exceed 100 characters'),
    body('category')
      .trim()
      .notEmpty()
      .withMessage('Category is required')
      .isLength({ max: 50 })
      .withMessage('Category cannot exceed 50 characters'),
    body('price')
      .isFloat({ min: 0 })
      .withMessage('Price must be a positive number'),
    body('quantity')
      .optional()
      .isInt({ min: 0 })
      .withMessage('Quantity must be a non-negative integer')
  ],
  async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ message: 'Validation failed', errors: errors.array() });
        return;
      }

      const { name, category, price, quantity = 0 } = req.body;

      const sweet = await Sweet.create({
        name,
        category,
        price,
        quantity
      });

      res.status(201).json(sweet);
    } catch (error: any) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
);

// GET /api/sweets - Get all sweets
router.get('/', async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const sweets = await Sweet.find().sort({ createdAt: -1 });
    res.status(200).json({ sweets, count: sweets.length });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/sweets/search - Search sweets
router.get(
  '/search',
  [
    query('name').optional().trim(),
    query('category').optional().trim(),
    query('minPrice').optional().isFloat({ min: 0 }),
    query('maxPrice').optional().isFloat({ min: 0 })
  ],
  async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ message: 'Validation failed', errors: errors.array() });
        return;
      }

      const { name, category, minPrice, maxPrice } = req.query;
      const query: any = {};

      if (name) {
        query.name = { $regex: name as string, $options: 'i' };
      }

      if (category) {
        query.category = { $regex: category as string, $options: 'i' };
      }

      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = parseFloat(minPrice as string);
        if (maxPrice) query.price.$lte = parseFloat(maxPrice as string);
      }

      const sweets = await Sweet.find(query).sort({ createdAt: -1 });
      res.status(200).json({ sweets, count: sweets.length });
    } catch (error: any) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
);

// PUT /api/sweets/:id - Update a sweet
router.put(
  '/:id',
  [
    body('name')
      .optional()
      .trim()
      .notEmpty()
      .withMessage('Sweet name cannot be empty')
      .isLength({ max: 100 })
      .withMessage('Sweet name cannot exceed 100 characters'),
    body('category')
      .optional()
      .trim()
      .notEmpty()
      .withMessage('Category cannot be empty')
      .isLength({ max: 50 })
      .withMessage('Category cannot exceed 50 characters'),
    body('price')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Price must be a positive number'),
    body('quantity')
      .optional()
      .isInt({ min: 0 })
      .withMessage('Quantity must be a non-negative integer')
  ],
  async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ message: 'Validation failed', errors: errors.array() });
        return;
      }

      const { id } = req.params;
      const updates = req.body;

      const sweet = await Sweet.findByIdAndUpdate(
        id,
        { $set: updates },
        { new: true, runValidators: true }
      );

      if (!sweet) {
        res.status(404).json({ message: 'Sweet not found' });
        return;
      }

      res.status(200).json(sweet);
    } catch (error: any) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
);

// DELETE /api/sweets/:id - Delete a sweet (Admin only)
router.delete('/:id', authorizeAdmin, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const sweet = await Sweet.findByIdAndDelete(id);

    if (!sweet) {
      res.status(404).json({ message: 'Sweet not found' });
      return;
    }

    res.status(200).json({ message: 'Sweet deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;

