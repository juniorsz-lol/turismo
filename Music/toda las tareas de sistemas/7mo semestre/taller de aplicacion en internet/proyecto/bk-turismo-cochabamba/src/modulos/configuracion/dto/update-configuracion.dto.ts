import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class UpdateConfiguracionDto {
  @IsString()
  @IsOptional()
  nombreSitio?: string;

  @IsString()
  @IsOptional()
  descripcion?: string;

  @IsString()
  @IsOptional()
  telefono?: string;

  @IsString()
  @IsOptional()
  celular?: string;

  @IsString()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  direccion?: string;

  @IsString()
  @IsOptional()
  whatsapp?: string;

  @IsString()
  @IsOptional()
  horarioAtencion?: string;

  @IsString()
  @IsOptional()
  logo?: string;

  @IsString()
  @IsOptional()
  favicon?: string;

  @IsString()
  @IsOptional()
  facebook?: string;

  @IsString()
  @IsOptional()
  instagram?: string;

  @IsString()
  @IsOptional()
  youtube?: string;

  @IsString()
  @IsOptional()
  tiktok?: string;

  @IsString()
  @IsOptional()
  googleMaps?: string;

  @IsString()
  @IsOptional()
  seoTitulo?: string;

  @IsString()
  @IsOptional()
  seoDescripcion?: string;

  @IsBoolean()
  @IsOptional()
  activo?: boolean;
}
