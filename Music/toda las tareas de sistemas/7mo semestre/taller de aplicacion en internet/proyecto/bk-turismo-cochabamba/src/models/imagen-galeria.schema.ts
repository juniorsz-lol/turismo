import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ImagenGaleriaDocument = ImagenGaleria & Document;

@Schema({ timestamps: true, collection: 'imagenes_galeria' })
export class ImagenGaleria {
  @Prop({ type: Types.ObjectId, ref: 'Galeria', required: true })
  galeriaId: Types.ObjectId;

  @Prop({ required: true })
  url: string;

  @Prop()
  alt?: string;

  @Prop({ default: 0 })
  orden: number;

  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export const ImagenGaleriaSchema = SchemaFactory.createForClass(ImagenGaleria);
