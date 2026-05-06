import { Request, Response } from 'express';
import { sendSuccess } from '../helpers/response.helper';
import { ProductService, productService } from '../services/product.service';
import { HttpStatus } from '../utils/http-status';

export class ProductController {
  constructor(private readonly service: ProductService = productService) {}

  public list = async (_req: Request, res: Response): Promise<void> => {
    const products = await this.service.listProducts();
    sendSuccess(res, products, 'Lista de productos obtenida correctamente');
  };

  public getById = async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);
    const product = await this.service.getProductById(id);
    sendSuccess(res, product, 'Producto obtenido correctamente');
  };

  public create = async (req: Request, res: Response): Promise<void> => {
    const product = await this.service.createProduct(req.body);
    sendSuccess(res, product, 'Producto creado correctamente', HttpStatus.CREATED);
  };

  public update = async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);
    const product = await this.service.updateProduct(id, req.body);
    sendSuccess(res, product, 'Producto actualizado correctamente');
  };

  public remove = async (req: Request, res: Response): Promise<void> => {
    const id = Number(req.params.id);
    await this.service.deleteProduct(id);
    sendSuccess(res, null, 'Producto eliminado correctamente');
  };
}

export const productController = new ProductController();
