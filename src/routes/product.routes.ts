import { Router } from 'express';
import { productController } from '../controllers/product.controller';
import { validate } from '../middlewares/validate.middleware';
import {
  createProductSchema,
  productIdSchema,
  updateProductSchema,
} from '../validators/product.validator';

const router = Router();

/**
 * @openapi
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: "Mouse inalámbrico"
 *         description:
 *           type: string
 *           nullable: true
 *           example: "Mouse ergonómico inalámbrico de 2.4 GHz"
 *         price:
 *           type: number
 *           example: 49.90
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     ProductInput:
 *       type: object
 *       required:
 *         - name
 *         - price
 *       properties:
 *         name:
 *           type: string
 *           example: "Mouse inalámbrico"
 *         description:
 *           type: string
 *           nullable: true
 *           example: "Mouse ergonómico inalámbrico de 2.4 GHz"
 *         price:
 *           type: number
 *           example: 49.90
 *     ApiResponse:
 *       type: object
 *       properties:
 *         success:
 *           type: boolean
 *         message:
 *           type: string
 *         data:
 *           type: object
 *           nullable: true
 */

/**
 * @openapi
 * /api/products:
 *   get:
 *     tags:
 *       - Productos
 *     summary: Listar todos los productos
 *     responses:
 *       200:
 *         description: Lista de productos obtenida correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 */
router.get('/', productController.list);

/**
 * @openapi
 * /api/products/{id}:
 *   get:
 *     tags:
 *       - Productos
 *     summary: Consultar un producto por su identificador
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Producto encontrado
 *       404:
 *         description: El producto no existe
 */
router.get('/:id', validate(productIdSchema), productController.getById);

/**
 * @openapi
 * /api/products:
 *   post:
 *     tags:
 *       - Productos
 *     summary: Crear un nuevo producto
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       201:
 *         description: Producto creado correctamente
 *       422:
 *         description: Datos de entrada inválidos
 */
router.post('/', validate(createProductSchema), productController.create);

/**
 * @openapi
 * /api/products/{id}:
 *   put:
 *     tags:
 *       - Productos
 *     summary: Actualizar un producto existente
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       200:
 *         description: Producto actualizado correctamente
 *       404:
 *         description: El producto no existe
 *       422:
 *         description: Datos de entrada inválidos
 */
router.put('/:id', validate(productIdSchema), validate(updateProductSchema), productController.update);

/**
 * @openapi
 * /api/products/{id}:
 *   delete:
 *     tags:
 *       - Productos
 *     summary: Eliminar un producto (borrado lógico)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Producto eliminado correctamente
 *       404:
 *         description: El producto no existe
 */
router.delete('/:id', validate(productIdSchema), productController.remove);

export { router as productRouter };
