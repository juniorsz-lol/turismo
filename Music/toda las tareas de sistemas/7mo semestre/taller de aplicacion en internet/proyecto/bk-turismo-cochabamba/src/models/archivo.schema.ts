import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ArchivoDocument = Archivo & Document;

@Schema({ timestamps: true, collection: 'archivos' })
export class Archivo {
  @Prop({ required: true })
  nombre: string;

  @Prop({ required: true })
  url: string;

  @Prop({ required: true })
  mimeType: string;

  @Prop({ type: Number, required: true })
  tamano: number;

  _id: Types.ObjectId;
  createdAt: Date;
}

export const ArchivoSchema = SchemaFactory.createForClass(Archivo);
