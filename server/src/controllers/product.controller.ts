import { Request, Response, NextFunction } from 'express';
import { ProductService } from '../services/product.service.js';
import { ApiResponse } from '../core/apiResponse.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';

// Get All Products with search, filter, sort, and pagination
export async function getProducts(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const result = await ProductService.listProducts(req.query as any);
    ApiResponse.paginated(res, result.items as any, result.page, result.limit, result.total, 'Products retrieved successfully');
  } catch (error) {
    next(error);
  }
}

// Get Single Product by Slug or ID
export async function getProductBySlug(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { slug } = req.params;
    const product = await ProductService.getProductBySlugOrId(slug);
    ApiResponse.success(res, product, 'Product details retrieved successfully');
  } catch (error) {
    next(error);
  }
}

// Get Related Products
export async function getRelatedProducts(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { slug } = req.params;
    const related = await ProductService.getRelatedProducts(slug);
    ApiResponse.success(res, related, 'Related formulations retrieved');
  } catch (error) {
    next(error);
  }
}

// Admin: Create New Product
export async function createProduct(req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const authorEmail = req.user?.email || 'admin@aarvpharmaceutical.com';
    const newProduct = await ProductService.createProduct(req.body, authorEmail);
    ApiResponse.created(res, newProduct, 'Formulation registered successfully in catalog');
  } catch (error) {
    next(error);
  }
}

// Admin: Update Product
export async function updateProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;
    const updated = await ProductService.updateProduct(id, req.body);
    ApiResponse.success(res, updated, 'Formulation updated successfully');
  } catch (error) {
    next(error);
  }
}

// Admin: Delete Product (Soft delete)
export async function deleteProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { id } = req.params;
    const result = await ProductService.deleteProduct(id);
    ApiResponse.success(res, null, result.message);
  } catch (error) {
    next(error);
  }
}

// Admin: Bulk Actions (Delete, Publish, Archive)
export async function bulkProductAction(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { ids, action } = req.body;
    const result = await ProductService.bulkAction(ids, action);
    ApiResponse.success(res, null, result.message);
  } catch (error) {
    next(error);
  }
}
