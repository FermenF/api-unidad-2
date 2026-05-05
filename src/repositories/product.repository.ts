import { Product, ProductCreationAttributes } from '../models/product.model';

export interface UpdateProductData {
  name?: string;
  description?: string | null;
  price?: number;
}

export class ProductRepository {
  public findAll(): Promise<Product[]> {
    return Product.findAll({ order: [['id', 'ASC']] });
  }

  public findById(id: number): Promise<Product | null> {
    return Product.findByPk(id);
  }

  public create(data: ProductCreationAttributes): Promise<Product> {
    return Product.create(data);
  }

  public async update(id: number, data: UpdateProductData): Promise<Product | null> {
    const product = await Product.findByPk(id);
    if (!product) return null;
    await product.update(data);
    return product;
  }

  public async delete(id: number): Promise<boolean> {
    const removed = await Product.destroy({ where: { id } });
    return removed > 0;
  }
}

export const productRepository = new ProductRepository();
