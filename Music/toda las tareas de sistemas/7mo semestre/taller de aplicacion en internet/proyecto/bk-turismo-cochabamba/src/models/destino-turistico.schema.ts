import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type DestinoTuristicoDocument = DestinoTuristico & Document;

@Schema({ timestamps: true, collection: 'destinos_turisticos' })
export class DestinoTuristico {
  @Prop({ required: true })
  nombre: string;

  @Prop({ required: true, unique: true })
  slug: string;

  @Prop()
  descripcion?: string;

  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export const DestinoTuristicoSchema =
  SchemaFactory.createForClass(DestinoTuristico);
