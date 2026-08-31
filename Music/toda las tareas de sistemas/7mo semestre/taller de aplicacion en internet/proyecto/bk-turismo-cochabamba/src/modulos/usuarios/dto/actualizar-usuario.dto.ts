import { IsEmail, IsEnum, IsOptional, IsString } from 'class-validator';
import { RolNombre } from '../../../common/enums/index';

export class ActualizarUsuarioDto {
  @IsString()
  @IsOptional()
  nombre?: string;

  @IsString()
  @IsOptional()
  apellido?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  telefono?: string;

  @IsEnum(RolNombre)
  @IsOptional()
  rol?: RolNombre;

  @IsOptional()
  activo?: boolean;
}

