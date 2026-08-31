import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { RolNombre } from '../../../common/enums/index';

export class CrearUsuarioDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre es requerido.' })
  nombre: string;

  @IsString()
  @IsOptional()
  apellido?: string;

  @IsEmail({}, { message: 'El email debe ser válido.' })
  @IsNotEmpty({ message: 'El email es requerido.' })
  email: string;

  @IsString()
  @IsOptional()
  telefono?: string;

  @IsString()
  @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres.' })
  contrasena: string;

  @IsEnum(RolNombre)
  @IsOptional()
  rol?: RolNombre;
}

