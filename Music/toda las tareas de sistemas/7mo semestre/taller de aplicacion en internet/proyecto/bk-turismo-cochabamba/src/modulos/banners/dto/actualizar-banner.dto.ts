import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class ActualizarBannerDto {
  @IsString()
  @IsOptional()
  titulo?: string;

  @IsString()
  @IsOptional()
  subtitulo?: string;

  @IsString()
  @IsOptional()
  imagen?: string;

  @IsString()
  @IsOptional()
  enlace?: string;

  @IsString()
  @IsOptional()
  textoBoton?: string;

  @IsBoolean()
  @IsOptional()
  activo?: boolean;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  orden?: number;

  @IsOptional()
  inicioAt?: string;

  @IsOptional()
  finAt?: string;
}
