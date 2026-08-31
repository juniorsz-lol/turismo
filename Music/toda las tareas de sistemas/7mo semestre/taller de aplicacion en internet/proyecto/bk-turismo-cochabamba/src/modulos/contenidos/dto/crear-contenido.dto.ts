import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
} from 'class-validator';
import { EstadoPublicacion, TipoContenido } from '../../../common/enums/index';

export class CrearContenidoDto {
  @IsEnum(TipoContenido)
  @IsNotEmpty({ message: 'El tipo de contenido es requerido.' })
  tipo: TipoContenido;

  @IsString()
  @IsNotEmpty({ message: 'El título es requerido.' })
  titulo: string;

  @IsString()
  @IsOptional()
  resumen?: string;

  @IsString()
  @IsOptional()
  descripcion?: string;

  @IsString()
  @IsOptional()
  imagenPortada?: string;

  @IsEnum(EstadoPublicacion)
  @IsOptional()
  estado?: EstadoPublicacion;

  @IsBoolean()
  @IsOptional()
  destacado?: boolean;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  orden?: number;

  @IsString()
  @IsOptional()
  seoTitulo?: string;

  @IsString()
  @IsOptional()
  seoDescripcion?: string;

  @IsString()
  @IsOptional()
  seoPalabrasClave?: string;

  @IsOptional()
  categoriaId?: string;

  @IsOptional()
  galeriaId?: string;

  @IsOptional()
  ubicacionId?: string;

  @IsOptional()
  destinoId?: string;

  @IsString()
  @IsOptional()
  duracion?: string;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  precio?: number;

  @IsString()
  @IsOptional()
  itinerario?: string;

  @IsString()
  @IsOptional()
  serviciosIncluidos?: string;

  @IsObject()
  @IsOptional()
  etiquetas?: string[];
}

