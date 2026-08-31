import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type AuditoriaDocument = Auditoria & Document;

@Schema({ timestamps: true, collection: 'auditorias' })
export class Auditoria {
  @Prop({ type: Types.ObjectId, ref: 'Usuario', required: true })
  usuarioId: Types.ObjectId;

  @Prop({ required: true })
  accion: string;

  @Prop({ required: true })
  entidad: string;

  @Prop()
  entidadId?: string;

  _id: Types.ObjectId;
  createdAt: Date;
}

export const AuditoriaSchema = SchemaFactory.createForClass(Auditoria);
