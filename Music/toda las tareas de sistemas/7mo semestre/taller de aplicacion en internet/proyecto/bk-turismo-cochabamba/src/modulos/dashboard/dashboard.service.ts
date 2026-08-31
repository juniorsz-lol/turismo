import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Destino } from '../../models/destino.schema';
import { Paquete } from '../../models/paquete.schema';
import { Alojamiento } from '../../models/alojamiento.schema';
import { Restaurante } from '../../models/restaurante.schema';
import { Operador } from '../../models/operador.schema';
import { Noticia } from '../../models/noticia.schema';
import { MensajeContacto } from '../../models/mensaje-contacto.schema';
import { Usuario } from '../../models/usuario.schema';

@Injectable()
export class DashboardService {
  constructor(
    @InjectModel(Destino.name) private readonly destinoModel: Model<Destino>,
    @InjectModel(Paquete.name) private readonly paqueteModel: Model<Paquete>,
    @InjectModel(Alojamiento.name) private readonly alojamientoModel: Model<Alojamiento>,
    @InjectModel(Restaurante.name) private readonly restauranteModel: Model<Restaurante>,
    @InjectModel(Operador.name) private readonly operadorModel: Model<Operador>,
    @InjectModel(Noticia.name) private readonly noticiaModel: Model<Noticia>,
    @InjectModel(MensajeContacto.name) private readonly mensajeModel: Model<MensajeContacto>,
    @InjectModel(Usuario.name) private readonly usuarioModel: Model<Usuario>,
  ) {}

  async obtenerDatos() {
    const [
      destinos,
      paquetes,
      alojamientos,
      restaurantes,
      operadores,
      noticias,
      mensajesNoLeidos,
      mensajes,
      usuarios,
    ] = await Promise.all([
      this.destinoModel.countDocuments({ deletedAt: null }).exec(),
      this.paqueteModel.countDocuments({ deletedAt: null }).exec(),
      this.alojamientoModel.countDocuments({ deletedAt: null }).exec(),
      this.restauranteModel.countDocuments({ deletedAt: null }).exec(),
      this.operadorModel.countDocuments({ deletedAt: null }).exec(),
      this.noticiaModel.countDocuments({ deletedAt: null }).exec(),
      this.mensajeModel.countDocuments({ leido: false, deletedAt: null }).exec(),
      this.mensajeModel.countDocuments({ deletedAt: null }).exec(),
      this.usuarioModel.countDocuments({ activo: true, deletedAt: null }).exec(),
    ]);

    const totalContenidos =
      destinos + paquetes + alojamientos + restaurantes + operadores + noticias;

    // Últimos destinos publicados
    const ultimosDestinos = await this.destinoModel
      .find({ deletedAt: null })
      .sort({ createdAt: -1 })
      .limit(5)
      .exec();

    // Últimos mensajes
    const ultimosMensajes = await this.mensajeModel
      .find({ deletedAt: null })
      .sort({ createdAt: -1 })
      .limit(5)
      .exec();

    return {
      resumen: {
        destinos,
        paquetes,
        alojamientos,
        restaurantes,
        operadores,
        noticias,
        totalContenidos,
        mensajes,
        mensajesNoLeidos,
        usuarios,
      },
      ultimosDestinos: ultimosDestinos.map((d) => d.toObject()),
      ultimosMensajes: ultimosMensajes.map((m) => m.toObject()),
    };
  }
}
