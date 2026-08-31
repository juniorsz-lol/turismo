import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type GaleriaDocument = Galeria & Document;

@Schema({ timestamps: true, collection: 'galerias' })
export class Galeria {
  @Prop({ required: true })
  titulo: string;

  @Prop({ required: true, unique: true })
  slug: string;

  @Prop()
  descripcion?: string;

  @Prop({ default: true })
  activa: boolean;

  @Prop()
  deletedAt?: Date;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'ImagenGaleria' }] })
  imagenes: Types.ObjectId[];

  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export const GaleriaSchema = SchemaFactory.createForClass(Galeria);
