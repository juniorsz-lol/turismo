import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type CategoriaDocument = Categoria & Document;

@Schema({ timestamps: true, collection: 'categorias' })
export class Categoria {
  @Prop({ required: true })
  nombre: string;

  @Prop({ required: true, unique: true })
  slug: string;

  @Prop()
  descripcion?: string;

  @Prop({ default: true })
  activo: boolean;

  @Prop()
  deletedAt?: Date;

  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export const CategoriaSchema = SchemaFactory.createForClass(Categoria);
