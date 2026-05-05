import { Request, Response } from 'express';
import { sendSuccess } from '../helpers/response.helper';
import { ProductService, productService } from '../services/product.service';
import { HttpStatus } from '../utils/http-status';

export class ProductController {
  constructor(private readonly service: ProductService = productService) {}

  public list = async (_req: Request, res: Response): Promise<void> => {
    const products = await this.service.listProducts();
    sendSuccess(res, products, 'Products retrieved successfully');
  };

  public getById = async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);
    const product = await this.service.getProductById(id);
    sendSuccess(res, product, 'Product retrieved successfully');
  };

  public create = async (req: Request, res: Response): Promise<void> => {
    const product = await this.service.createProduct(req.body);
    sendSuccess(res, product, 'Product created successfully', HttpStatus.CREATED);
  };

  public update = async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);
    const product = await this.service.updateProduct(id, req.body);
    sendSuccess(res, product, 'Product updated successfully');
  };

  public remove = async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);
    await this.service.deleteProduct(id);
    sendSuccess(res, null, 'Product deleted successfully');
  };
}

export const productController = new ProductController();
