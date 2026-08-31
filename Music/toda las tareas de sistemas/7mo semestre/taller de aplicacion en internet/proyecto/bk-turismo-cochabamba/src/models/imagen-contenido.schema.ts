import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ImagenContenidoDocument = ImagenContenido & Document;

@Schema({ timestamps: true, collection: 'imagenes_contenido' })
export class ImagenContenido {
  @Prop({ required: true })
  url: string;

  @Prop()
  alt?: string;

  @Prop({ default: 0 })
  orden: number;

  @Prop({ type: Types.ObjectId, ref: 'Destino' })
  destinoId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Paquete' })
  paqueteId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Alojamiento' })
  alojamientoId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Restaurante' })
  restauranteId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Operador' })
  operadorId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Noticia' })
  noticiaId?: Types.ObjectId;

  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export const ImagenContenidoSchema =
  SchemaFactory.createForClass(ImagenContenido);
