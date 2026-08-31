import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type UsuarioDocument = Usuario & Document;

@Schema({ timestamps: true, collection: 'usuarios' })
export class Usuario {
  @Prop({ required: true })
  nombre: string;

  @Prop()
  apellido?: string;

  @Prop({ required: true, unique: true, lowercase: true })
  email: string;

  @Prop()
  telefono?: string;

  @Prop({ required: true })
  contrasena: string;

  @Prop({ enum: ['ADMIN', 'EDITOR'], default: 'ADMIN' })
  rol: string;

  @Prop({ default: true })
  activo: boolean;

  @Prop()
  ultimoAcceso?: Date;

  @Prop({ unique: true, sparse: true })
  resetToken?: string;

  @Prop()
  resetTokenExpiry?: Date;

  @Prop()
  deletedAt?: Date;

  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export const UsuarioSchema = SchemaFactory.createForClass(Usuario);
