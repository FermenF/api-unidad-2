import { NotFoundError } from '../helpers/app-error';
import { Product } from '../models/product.model';
import { ProductRepository, productRepository } from '../repositories/product.repository';
import { CreateProductInput, UpdateProductInput } from '../validators/product.validator';

export class ProductService {
  constructor(private readonly repository: ProductRepository = productRepository) {}

  public listProducts(): Promise<Product[]> {
    return this.repository.findAll();
  }

  public async getProductById(id: number): Promise<Product> {
    const product = await this.repository.findById(id);
    if (!product) {
      throw new NotFoundError('Producto', id);
    }
    return product;
  }

  public createProduct(input: CreateProductInput): Promise<Product> {
    return this.repository.create({
      name: input.name,
      description: input.description ?? null,
      price: input.price,
    });
  }

  public async updateProduct(id: number, input: UpdateProductInput): Promise<Product> {
    const product = await this.repository.update(id, input);
    if (!product) {
      throw new NotFoundError('Producto', id);
    }
    return product;
  }

  public async deleteProduct(id: number): Promise<void> {
    const deleted = await this.repository.delete(id);
    if (!deleted) {
      throw new NotFoundError('Producto', id);
    }
  }
}

export const productService = new ProductService();
