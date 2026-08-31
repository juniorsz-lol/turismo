import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type MensajeContactoDocument = MensajeContacto & Document;

@Schema({ timestamps: true, collection: 'mensajes_contacto' })
export class MensajeContacto {
  @Prop({ required: true })
  nombre: string;

  @Prop({ required: true })
  email: string;

  @Prop()
  telefono?: string;

  @Prop({ required: true })
  asunto: string;

  @Prop({ type: String, required: true })
  mensaje: string;

  @Prop({ default: false })
  leido: boolean;

  @Prop()
  leidoAt?: Date;

  @Prop()
  ip?: string;

  @Prop()
  deletedAt?: Date;

  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export const MensajeContactoSchema =
  SchemaFactory.createForClass(MensajeContacto);
