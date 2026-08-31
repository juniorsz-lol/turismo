import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CrearPaginaDto {
  @IsString()
  @IsNotEmpty({ message: 'El título es requerido.' })
  titulo: string;

  @IsString()
  @IsNotEmpty({ message: 'El slug es requerido.' })
  slug: string;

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
