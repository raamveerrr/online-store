import { body, param, query } from 'express-validator';

export const productValidationRules = {
  create: [
    body('title').notEmpty().withMessage('Title is required'),
    body('description').optional().isString(),
    body('price')
      .isFloat({ gt: 0 })
      .withMessage('Price must be greater than 0'),
    body('compare_at_price')
      .optional()
      .isFloat({ gt: 0 })
      .withMessage('Compare at price must be greater than 0'),
    body('images').optional().isArray(),
    body('category').notEmpty().withMessage('Category is required'),
    body('sizes').optional().isArray(),
  ],
  update: [
    param('id').isUUID().withMessage('Invalid product ID'),
    body('title').optional().notEmpty().withMessage('Title cannot be empty'),
    body('description').optional().isString(),
    body('price')
      .optional()
      .isFloat({ gt: 0 })
      .withMessage('Price must be greater than 0'),
    body('compare_at_price')
      .optional()
      .isFloat({ gt: 0 })
      .withMessage('Compare at price must be greater than 0'),
    body('images').optional().isArray(),
    body('category').optional().notEmpty().withMessage('Category cannot be empty'),
    body('sizes').optional().isArray(),
  ],
  getById: [param('id').isUUID().withMessage('Invalid product ID')],
  delete: [param('id').isUUID().withMessage('Invalid product ID')],
  getByCategory: [
    query('category').notEmpty().withMessage('Category is required'),
  ],
};

export const cartValidationRules = {
  addItem: [
    body('productId').notEmpty().withMessage('Product ID is required'),
    body('quantity')
      .optional()
      .isInt({ min: 1 })
      .withMessage('Quantity must be at least 1'),
    body('size').notEmpty().withMessage('Size is required'),
  ],
  updateItem: [
    param('itemId').notEmpty().withMessage('Item ID is required'),
    body('quantity')
      .isInt({ min: 0 })
      .withMessage('Quantity must be 0 or greater'),
  ],
  removeItem: [
    param('itemId').notEmpty().withMessage('Item ID is required'),
  ],
};
