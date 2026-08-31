import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { MensajeContacto } from '../../models/mensaje-contacto.schema';
import { RespuestaMensaje } from '../../models/respuesta-mensaje.schema';
import { normalizarPaginacion } from '../../common/utils/paginacion.util';
import { CrearMensajeDto } from './dto/crear-mensaje.dto';
import { ResponderMensajeDto } from './dto/responder-mensaje.dto';

@Injectable()
export class MensajesService {
  constructor(
    @InjectModel(MensajeContacto.name)
    private readonly mensajeModel: Model<MensajeContacto>,
    @InjectModel(RespuestaMensaje.name)
    private readonly respuestaModel: Model<RespuestaMensaje>,
  ) {}

  async crearMensaje(datos: CrearMensajeDto, ip?: string) {
    const creado = await this.mensajeModel.create({
      ...datos,
      ip: ip ?? null,
    });
    return this.map(creado);
  }

  async listar(consulta: any) {
    const { skip, take, pagina, limite } = normalizarPaginacion(consulta);
    const filtro: Record<string, unknown> = { deletedAt: null };

    if (consulta.buscar) {
      filtro.$or = [
        { nombre: new RegExp(consulta.buscar, 'i') },
        { asunto: new RegExp(consulta.buscar, 'i') },
        { email: new RegExp(consulta.buscar, 'i') },
      ];
    }

    if (consulta.leido !== undefined && consulta.leido !== '') {
      filtro.leido = consulta.leido === 'true' || consulta.leido === true;
    }

    if (consulta.mensajeId) {
      filtro._id = new Types.ObjectId(consulta.mensajeId);
    }

    const [total, datos] = await Promise.all([
      this.mensajeModel.countDocuments(filtro).exec(),
      this.mensajeModel
        .find(filtro)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(take)
        .exec(),
    ]);

    const datosMap = await Promise.all(
      datos.map(async (d) => {
        const respuestas = await this.respuestaModel
          .find({ mensajeContactoId: d._id })
          .sort({ createdAt: 1 })
          .exec();
        return {
          ...this.map(d),
          respuestas: respuestas.map((r) => this.mapResp(r)),
          cantidadRespuestas: respuestas.length,
        };
      }),
    );

    return {
      datos: datosMap,
      total,
      pagina,
      limite,
      totalPaginas: Math.ceil(total / limite),
    };
  }

  async obtener(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException('El mensaje no existe.');
    }

    const mensaje = await this.mensajeModel
      .findOne({ _id: new Types.ObjectId(id), deletedAt: null })
      .exec();
    if (!mensaje) {
      throw new NotFoundException('El mensaje no existe.');
    }

    const respuestas = await this.respuestaModel
      .find({ mensajeContactoId: mensaje._id })
      .sort({ createdAt: 1 })
      .populate('usuarioId', 'nombre email rol')
      .exec();

    return {
      ...this.map(mensaje),
      respuestas: respuestas.map((r) => this.mapResp(r)),
    };
  }

  async marcarLeido(id: string) {
    const mensaje = await this.mensajeModel
      .findById(new Types.ObjectId(id))
      .exec();
    if (!mensaje) {
      throw new NotFoundException('El mensaje no existe.');
    }

    const actualizado = await this.mensajeModel.findByIdAndUpdate(
      mensaje._id,
      { leido: true, leidoAt: mensaje.leido ? mensaje.leidoAt : new Date() },
      { new: true },
    );
    return this.map(actualizado);
  }

  async responder(id: string, datos: ResponderMensajeDto, usuarioId: string) {
    const mensaje = await this.mensajeModel
      .findById(new Types.ObjectId(id))
      .exec();
    if (!mensaje) {
      throw new NotFoundException('El mensaje no existe.');
    }

    const respuesta = await this.respuestaModel.create({
      mensajeContactoId: mensaje._id,
      contenido: datos.contenido,
      remitente: 'ADMIN',
      usuarioId: new Types.ObjectId(usuarioId),
    });

    if (!mensaje.leido) {
      await this.mensajeModel.updateOne(
        { _id: mensaje._id },
        { leido: true, leidoAt: new Date() },
      );
    }

    return this.mapResp(respuesta);
  }

  async eliminar(id: string) {
    const mensaje = await this.mensajeModel
      .findById(new Types.ObjectId(id))
      .exec();
    if (!mensaje) {
      throw new NotFoundException('El mensaje no existe.');
    }
    await this.mensajeModel.updateOne(
      { _id: mensaje._id },
      { deletedAt: new Date() },
    );
    return { message: 'Mensaje eliminado correctamente.' };
  }

  async estadisticas() {
    const [total, noLeidos, totalHoy] = await Promise.all([
      this.mensajeModel.countDocuments({ deletedAt: null }).exec(),
      this.mensajeModel.countDocuments({ leido: false, deletedAt: null }).exec(),
      this.mensajeModel
        .countDocuments({
          deletedAt: null,
          createdAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) },
        })
        .exec(),
    ]);

    return { total, noLeidos, totalHoy };
  }

  private map(doc: any) {
    const obj = doc.toObject();
    return { ...obj, id: doc._id.toString() };
  }

  private mapResp(doc: any) {
    const obj = doc.toObject();
    return { ...obj, id: doc._id.toString() };
  }
}
