import { Type } from 'class-transformer';
import { IsBoolean, IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { EstadoPublicacion, TipoContenido } from '../../../common/enums/index';

export class ConsultaContenidoDto {
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  pagina?: number;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  limite?: number;

  @IsString()
  @IsOptional()
  buscar?: string;

  @IsEnum(EstadoPublicacion)
  @IsOptional()
  estado?: EstadoPublicacion;

  @IsEnum(TipoContenido)
  @IsOptional()
  tipo?: TipoContenido;

  @IsBoolean()
  @IsOptional()
  @Type(() => Boolean)
  destacado?: boolean;

  @IsString()
  @IsOptional()
  categoriaId?: string;

  @IsString()
  @IsOptional()
  etiqueta?: string;
}

