import { z } from 'zod';

export const createProductSchema = z.object({
  body: z.object({
    name: z
      .string({ required_error: 'El nombre es obligatorio' })
      .trim()
      .min(1, 'El nombre no puede estar vacío')
      .max(150, 'El nombre debe tener máximo 150 caracteres'),
    description: z
      .string()
      .trim()
      .max(2000, 'La descripción debe tener máximo 2000 caracteres')
      .nullable()
      .optional(),
    price: z
      .number({
        required_error: 'El precio es obligatorio',
        invalid_type_error: 'El precio debe ser un número',
      })
      .nonnegative('El precio debe ser mayor o igual a 0'),
  }),
});

export const updateProductSchema = z.object({
  body: z
    .object({
      name: z
        .string()
        .trim()
        .min(1, 'El nombre no puede estar vacío')
        .max(150, 'El nombre debe tener máximo 150 caracteres')
        .optional(),
      description: z
        .string()
        .trim()
        .max(2000, 'La descripción debe tener máximo 2000 caracteres')
        .nullable()
        .optional(),
      price: z
        .number({ invalid_type_error: 'El precio debe ser un número' })
        .nonnegative('El precio debe ser mayor o igual a 0')
        .optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'Debe enviar al menos un campo para actualizar',
    }),
});

export const productIdSchema = z.object({
  params: z.object({
    id: z
      .string()
      .regex(/^\d+$/, 'El id debe ser un entero positivo')
      .transform((value) => Number(value)),
  }),
});

export type CreateProductInput = z.infer<typeof createProductSchema>['body'];
export type UpdateProductInput = z.infer<typeof updateProductSchema>['body'];
