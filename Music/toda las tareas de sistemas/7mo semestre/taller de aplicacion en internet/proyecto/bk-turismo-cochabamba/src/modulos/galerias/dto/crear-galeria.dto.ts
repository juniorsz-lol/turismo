import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CrearGaleriaDto {
  @IsString()
  @IsNotEmpty({ message: 'El título es requerido.' })
  titulo: string;

  @IsString()
  @IsOptional()
  descripcion?: string;
}
