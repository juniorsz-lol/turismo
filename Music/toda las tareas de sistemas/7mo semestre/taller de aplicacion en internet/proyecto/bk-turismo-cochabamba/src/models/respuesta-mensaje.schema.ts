import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type RespuestaMensajeDocument = RespuestaMensaje & Document;

@Schema({ timestamps: true, collection: 'respuestas_mensaje' })
export class RespuestaMensaje {
  @Prop({ type: Types.ObjectId, ref: 'MensajeContacto', required: true })
  mensajeContactoId: Types.ObjectId;

  @Prop({ type: String, required: true })
  contenido: string;

  @Prop({ default: 'ADMIN' })
  remitente: string;

  @Prop({ type: Types.ObjectId, ref: 'Usuario' })
  usuarioId?: Types.ObjectId;

  _id: Types.ObjectId;
  createdAt: Date;
}

export const RespuestaMensajeSchema =
  SchemaFactory.createForClass(RespuestaMensaje);
