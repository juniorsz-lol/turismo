import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type UbicacionDocument = Ubicacion & Document;

@Schema({ timestamps: true, collection: 'ubicaciones' })
export class Ubicacion {
  @Prop({ required: true })
  nombre: string;

  @Prop()
  direccion?: string;

  @Prop()
  ciudad?: string;

  @Prop()
  departamento?: string;

  @Prop({ default: 'Bolivia' })
  pais?: string;

  @Prop({ type: Number })
  latitud?: number;

  @Prop({ type: Number })
  longitud?: number;

  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export const UbicacionSchema = SchemaFactory.createForClass(Ubicacion);
