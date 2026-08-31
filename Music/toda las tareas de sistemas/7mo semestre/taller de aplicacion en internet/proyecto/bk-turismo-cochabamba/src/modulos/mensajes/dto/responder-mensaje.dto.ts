import { IsNotEmpty, IsString } from 'class-validator';

export class ResponderMensajeDto {
  @IsString()
  @IsNotEmpty({ message: 'El contenido de la respuesta es requerido.' })
  contenido: string;
}
