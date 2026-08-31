import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Usuario } from '../../models/usuario.schema';
import { hashearContrasena } from '../../common/utils/seguridad.util';
import { CrearUsuarioDto } from './dto/crear-usuario.dto';
import { ActualizarUsuarioDto } from './dto/actualizar-usuario.dto';
import { normalizarPaginacion } from '../../common/utils/paginacion.util';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectModel(Usuario.name) private readonly usuarioModel: Model<Usuario>,
  ) {}

  async listar(consulta: any) {
    const { skip, take, pagina, limite } = normalizarPaginacion(consulta);

    const filtro: Record<string, unknown> = { deletedAt: null };

    if (consulta.buscar) {
      const buscar = new RegExp(consulta.buscar, 'i');
      filtro.$or = [{ nombre: buscar }, { email: buscar }];
    }

    if (consulta.activo !== undefined) {
      filtro.activo = consulta.activo === 'true' || consulta.activo === true;
    }

    if (consulta.rol) {
      filtro.rol = consulta.rol;
    }

    const [total, datos] = await Promise.all([
      this.usuarioModel.countDocuments(filtro).exec(),
      this.usuarioModel
        .find(filtro)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(take)
        .exec(),
    ]);

    return {
      datos: datos.map((d) => this.limpiar(d)),
      total,
      pagina,
      limite,
      totalPaginas: Math.ceil(total / limite),
    };
  }

  async obtenerPorId(id: string) {
    const usuario = await this.usuarioModel
      .findOne({ _id: new Types.ObjectId(id), deletedAt: null })
      .exec();
    if (!usuario) {
      throw new NotFoundException('El usuario no existe.');
    }
    return this.limpiar(usuario);
  }

  async crear(datos: CrearUsuarioDto) {
    const email = datos.email.toLowerCase();
    const existe = await this.usuarioModel.findOne({ email }).exec();
    if (existe) {
      throw new ConflictException('Ya existe un usuario con ese email.');
    }

    const creado = await this.usuarioModel.create({
      ...datos,
      email,
      contrasena: hashearContrasena(datos.contrasena),
    });

    return this.limpiar(creado);
  }

  async actualizar(id: string, datos: ActualizarUsuarioDto) {
    const usuario = await this.usuarioModel
      .findOne({ _id: new Types.ObjectId(id), deletedAt: null })
      .exec();
    if (!usuario) {
      throw new NotFoundException('El usuario no existe.');
    }

    const data: any = datos;

    if (datos.email) {
      const email = datos.email.toLowerCase();
      const existe = await this.usuarioModel
        .findOne({ email, _id: { $ne: usuario._id } })
        .exec();
      if (existe) {
        throw new ConflictException('Ya existe un usuario con ese email.');
      }
      data.email = email;
    }

    const actualizado = await this.usuarioModel.findByIdAndUpdate(
      usuario._id,
      data,
      { new: true },
    );
    return this.limpiar(actualizado);
  }

  async eliminar(id: string) {
    const usuario = await this.usuarioModel
      .findById(new Types.ObjectId(id))
      .exec();
    if (!usuario) {
      throw new NotFoundException('El usuario no existe.');
    }

    await this.usuarioModel.updateOne(
      { _id: usuario._id },
      { deletedAt: new Date(), activo: false },
    );
    return { message: 'Usuario eliminado correctamente.' };
  }

  private limpiar(usuario: any) {
    const obj = usuario.toObject();
    const { contrasena, resetToken, resetTokenExpiry, ...resto } = obj;
    return { ...resto, id: usuario._id.toString() };
  }
}
