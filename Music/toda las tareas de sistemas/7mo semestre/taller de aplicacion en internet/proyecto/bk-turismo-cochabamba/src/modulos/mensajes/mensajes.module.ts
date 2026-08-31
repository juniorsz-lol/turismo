import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MensajesController } from './mensajes.controller';
import { MensajesService } from './mensajes.service';
import { MensajeContacto, MensajeContactoSchema } from '../../models/mensaje-contacto.schema';
import { RespuestaMensaje, RespuestaMensajeSchema } from '../../models/respuesta-mensaje.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: MensajeContacto.name, schema: MensajeContactoSchema },
      { name: RespuestaMensaje.name, schema: RespuestaMensajeSchema },
    ]),
  ],
  controllers: [MensajesController],
  providers: [MensajesService],
})
export class MensajesModule {}
