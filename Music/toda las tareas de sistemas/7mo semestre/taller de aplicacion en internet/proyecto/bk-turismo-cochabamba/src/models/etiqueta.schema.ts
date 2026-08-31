import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type EtiquetaDocument = Etiqueta & Document;

@Schema({ timestamps: true, collection: 'etiquetas' })
export class Etiqueta {
  @Prop({ required: true })
  nombre: string;

  @Prop({ required: true, unique: true })
  slug: string;

  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export const EtiquetaSchema = SchemaFactory.createForClass(Etiqueta);
