import { z } from 'zod';

export const createProductSchema = z.object({
  body: z.object({
    name: z
      .string({ required_error: 'name is required' })
      .trim()
      .min(1, 'name cannot be empty')
      .max(150, 'name must be at most 150 characters'),
    description: z
      .string()
      .trim()
      .max(2000, 'description must be at most 2000 characters')
      .nullable()
      .optional(),
    price: z
      .number({ required_error: 'price is required', invalid_type_error: 'price must be a number' })
      .nonnegative('price must be greater than or equal to 0'),
  }),
});

export const updateProductSchema = z.object({
  body: z
    .object({
      name: z.string().trim().min(1).max(150).optional(),
      description: z.string().trim().max(2000).nullable().optional(),
      price: z.number().nonnegative().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field must be provided for update',
    }),
});

export const productIdSchema = z.object({
  params: z.object({
    id: z
      .string()
      .regex(/^\d+$/, 'id must be a positive integer')
      .transform((value) => Number(value)),
  }),
});

export type CreateProductInput = z.infer<typeof createProductSchema>['body'];
export type UpdateProductInput = z.infer<typeof updateProductSchema>['body'];
