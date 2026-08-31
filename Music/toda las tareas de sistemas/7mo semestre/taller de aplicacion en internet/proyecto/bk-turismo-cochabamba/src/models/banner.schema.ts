import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type BannerDocument = Banner & Document;

@Schema({ timestamps: true, collection: 'banners' })
export class Banner {
  @Prop({ required: true })
  titulo: string;

  @Prop()
  subtitulo?: string;

  @Prop({ required: true })
  imagen: string;

  @Prop({ type: Types.ObjectId, ref: 'Archivo' })
  imagenId?: Types.ObjectId;

  @Prop()
  enlace?: string;

  @Prop()
  textoBoton?: string;

  @Prop({ default: true })
  activo: boolean;

  @Prop({ default: 0 })
  orden: number;

  @Prop()
  inicioAt?: Date;

  @Prop()
  finAt?: Date;

  @Prop()
  deletedAt?: Date;

  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export const BannerSchema = SchemaFactory.createForClass(Banner);
