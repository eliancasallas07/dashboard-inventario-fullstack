import { Schema, model, Document } from 'mongoose';

export interface IProduct extends Document {
  title: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  stock: number;
  creationAt: Date;
  updatedAt: Date;
  status?: string;
  sku?: string;
}

const productSchema = new Schema<IProduct>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true },
    images: { type: [String], default: [] },
    stock: { type: Number, required: true, min: 0 },
    status: { type: String, default: 'active' },
    sku: { type: String },
  },
  {
    timestamps: { createdAt: 'creationAt', updatedAt: 'updatedAt' },
  }
);

export const Product = model<IProduct>('Product', productSchema);
