import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PaginaDocument = Pagina & Document;

@Schema({ timestamps: true, collection: 'paginas' })
export class Pagina {
  @Prop({ required: true })
  titulo: string;

  @Prop({ required: true, unique: true })
  slug: string;

  @Prop({ type: String })
  contenido?: string;

  @Prop()
  seoTitulo?: string;

  @Prop()
  seoDescripcion?: string;

  @Prop()
  seoPalabrasClave?: string;

  @Prop({ default: false })
  publicada: boolean;

  @Prop()
  deletedAt?: Date;

  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export const PaginaSchema = SchemaFactory.createForClass(Pagina);
