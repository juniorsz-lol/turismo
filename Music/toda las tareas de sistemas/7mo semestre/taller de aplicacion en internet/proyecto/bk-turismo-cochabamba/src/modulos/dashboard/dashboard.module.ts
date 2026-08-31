import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { Destino, DestinoSchema } from '../../models/destino.schema';
import { Paquete, PaqueteSchema } from '../../models/paquete.schema';
import { Alojamiento, AlojamientoSchema } from '../../models/alojamiento.schema';
import { Restaurante, RestauranteSchema } from '../../models/restaurante.schema';
import { Operador, OperadorSchema } from '../../models/operador.schema';
import { Noticia, NoticiaSchema } from '../../models/noticia.schema';
import { MensajeContacto, MensajeContactoSchema } from '../../models/mensaje-contacto.schema';
import { Usuario, UsuarioSchema } from '../../models/usuario.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Destino.name, schema: DestinoSchema },
      { name: Paquete.name, schema: PaqueteSchema },
      { name: Alojamiento.name, schema: AlojamientoSchema },
      { name: Restaurante.name, schema: RestauranteSchema },
      { name: Operador.name, schema: OperadorSchema },
      { name: Noticia.name, schema: NoticiaSchema },
      { name: MensajeContacto.name, schema: MensajeContactoSchema },
      { name: Usuario.name, schema: UsuarioSchema },
    ]),
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
