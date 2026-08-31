import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { EstadoPublicacion } from '../common/enums/index';

export type PaqueteDocument = Paquete & Document;

@Schema({ timestamps: true, collection: 'paquetes' })
export class Paquete {
  @Prop({ required: true })
  titulo: string;

  @Prop({ required: true, unique: true })
  slug: string;

  @Prop()
  resumen?: string;

  @Prop({ type: String })
  descripcion?: string;

  @Prop()
  imagenPortada?: string;

  @Prop({ type: Types.ObjectId, ref: 'Archivo' })
  imagenPortadaId?: Types.ObjectId;

  @Prop({ enum: Object.values(EstadoPublicacion), default: EstadoPublicacion.BORRADOR })
  estado: string;

  @Prop({ default: false })
  destacado: boolean;

  @Prop({ default: 0 })
  orden: number;

  @Prop()
  fechaPublicacion?: Date;

  @Prop()
  seoTitulo?: string;

  @Prop()
  seoDescripcion?: string;

  @Prop()
  seoPalabrasClave?: string;

  @Prop()
  duracion?: string;

  @Prop({ type: Number })
  precio?: number;

  @Prop({ type: String })
  itinerario?: string;

  @Prop({ type: String })
  serviciosIncluidos?: string;

  @Prop({ type: Types.ObjectId, ref: 'Categoria' })
  categoriaId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Usuario' })
  usuarioId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Galeria' })
  galeriaId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Ubicacion' })
  ubicacionId?: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'DestinoTuristico' })
  destinoId?: Types.ObjectId;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'ImagenContenido' }] })
  imagenes: Types.ObjectId[];

  @Prop({ type: [{ type: Types.ObjectId, ref: 'Etiqueta' }] })
  etiquetas: Types.ObjectId[];

  @Prop()
  deletedAt?: Date;

  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export const PaqueteSchema = SchemaFactory.createForClass(Paquete);
