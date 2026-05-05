import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  AllowNull,
  Default,
  CreatedAt,
  UpdatedAt,
  DeletedAt,
} from 'sequelize-typescript';

export interface ProductAttributes {
  id: number;
  name: string;
  description: string | null;
  price: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export type ProductCreationAttributes = Omit<
  ProductAttributes,
  'id' | 'createdAt' | 'updatedAt' | 'deletedAt'
>;

@Table({
  tableName: 'products',
  underscored: true,
  timestamps: true,
  paranoid: true,
})
export class Product extends Model<ProductAttributes, ProductCreationAttributes> {
  @PrimaryKey
  @AutoIncrement
  @Column({ field: 'id', type: DataType.INTEGER })
  declare id: number;

  @AllowNull(false)
  @Column({ field: 'name', type: DataType.STRING(150) })
  declare name: string;

  @AllowNull(true)
  @Default(null)
  @Column({ field: 'description', type: DataType.TEXT })
  declare description: string | null;

  @AllowNull(false)
  @Column({ field: 'price', type: DataType.DECIMAL(12, 2) })
  declare price: number;

  @CreatedAt
  @Column({ field: 'created_at', type: DataType.DATE })
  declare createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at', type: DataType.DATE })
  declare updatedAt: Date;

  @DeletedAt
  @Column({ field: 'deleted_at', type: DataType.DATE })
  declare deletedAt: Date | null;
}
