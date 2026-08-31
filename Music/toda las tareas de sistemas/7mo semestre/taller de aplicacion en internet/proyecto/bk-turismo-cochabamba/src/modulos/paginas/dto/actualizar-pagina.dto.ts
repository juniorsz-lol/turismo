import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class ActualizarPaginaDto {
  @IsString()
  @IsOptional()
  titulo?: string;

  @IsString()
  @IsOptional()
  slug?: string;

  @IsString()
  @IsOptional()
  contenido?: string;

  @IsString()
  @IsOptional()
  seoTitulo?: string;

  @IsString()
  @IsOptional()
  seoDescripcion?: string;

  @IsString()
  @IsOptional()
  seoPalabrasClave?: string;

  @IsBoolean()
  @IsOptional()
  publicada?: boolean;
}
