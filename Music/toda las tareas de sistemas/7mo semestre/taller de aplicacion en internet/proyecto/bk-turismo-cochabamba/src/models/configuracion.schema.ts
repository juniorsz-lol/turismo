import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ConfiguracionDocument = Configuracion & Document;

@Schema({ timestamps: true, collection: 'configuraciones' })
export class Configuracion {
  @Prop({ required: true })
  nombreSitio: string;

  @Prop({ type: String })
  descripcion?: string;

  @Prop()
  telefono?: string;

  @Prop()
  celular?: string;

  @Prop()
  email?: string;

  @Prop()
  direccion?: string;

  @Prop()
  whatsapp?: string;

  @Prop()
  horarioAtencion?: string;

  @Prop()
  logo?: string;

  @Prop()
  favicon?: string;

  @Prop()
  facebook?: string;

  @Prop()
  instagram?: string;

  @Prop()
  youtube?: string;

  @Prop()
  tiktok?: string;

  @Prop({ type: String })
  googleMaps?: string;

  @Prop()
  seoTitulo?: string;

  @Prop()
  seoDescripcion?: string;

  @Prop({ default: true })
  activo: boolean;

  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export const ConfiguracionSchema = SchemaFactory.createForClass(Configuracion);
