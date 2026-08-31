import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CrearMensajeDto {
  @IsString()
  @IsNotEmpty({ message: 'El nombre es requerido.' })
  nombre: string;

  @IsEmail({}, { message: 'El email debe ser válido.' })
  @IsNotEmpty({ message: 'El email es requerido.' })
  email: string;

  @IsString()
  @IsOptional()
  telefono?: string;

  @IsString()
  @IsNotEmpty({ message: 'El asunto es requerido.' })
  asunto: string;

  @IsString()
  @IsNotEmpty({ message: 'El mensaje es requerido.' })
  mensaje: string;
}
