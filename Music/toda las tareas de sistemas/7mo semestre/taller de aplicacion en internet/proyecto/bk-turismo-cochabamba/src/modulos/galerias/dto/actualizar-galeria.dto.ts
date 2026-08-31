import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class ActualizarGaleriaDto {
  @IsString()
  @IsOptional()
  titulo?: string;

  @IsString()
  @IsOptional()
  descripcion?: string;

  @IsBoolean()
  @IsOptional()
  activa?: boolean;
}
