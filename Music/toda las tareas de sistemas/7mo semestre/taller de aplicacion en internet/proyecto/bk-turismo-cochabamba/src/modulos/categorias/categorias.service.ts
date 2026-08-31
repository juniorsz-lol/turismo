import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Categoria } from '../../models/categoria.schema';
import { generarSlug } from '../../common/utils/slug.util';
import { CrearCategoriaDto } from './dto/crear-categoria.dto';
import { ActualizarCategoriaDto } from './dto/actualizar-categoria.dto';

@Injectable()
export class CategoriasService {
  constructor(
    @InjectModel(Categoria.name) private readonly categoriaModel: Model<Categoria>,
  ) {}

  async listarPublicas() {
    return this.listar({ activo: true });
  }

  async listar(consulta: any) {
    const filtro: Record<string, unknown> = { deletedAt: null };

    if (consulta.buscar) {
      filtro.nombre = new RegExp(consulta.buscar, 'i');
    }
    if (consulta.activo !== undefined && consulta.activo !== '') {
      filtro.activo =
        consulta.activo === 'true' || consulta.activo === true;
    }

    const datos = await this.categoriaModel
      .find(filtro)
      .sort({ nombre: 1 })
      .exec();

    return datos.map((d) => this.map(d));
  }

  async obtenerPorId(id: string) {
    const categoria = await this.categoriaModel
      .findOne({ _id: new Types.ObjectId(id), deletedAt: null })
      .exec();
    if (!categoria) {
      throw new NotFoundException('La categoría no existe.');
    }
    return this.map(categoria);
  }

  async crear(datos: CrearCategoriaDto) {
    const slug = generarSlug(datos.nombre);
    const existe = await this.categoriaModel.findOne({ slug }).exec();
    if (existe) {
      throw new ConflictException('Ya existe una categoría con ese nombre.');
    }

    const creada = await this.categoriaModel.create({
      ...datos,
      slug,
    });
    return this.map(creada);
  }

  async actualizar(id: string, datos: ActualizarCategoriaDto) {
    const categoria = await this.categoriaModel
      .findById(new Types.ObjectId(id))
      .exec();
    if (!categoria) {
      throw new NotFoundException('La categoría no existe.');
    }

    const data: any = { ...datos };

    if (datos.nombre && datos.nombre !== categoria.nombre) {
      data.slug = generarSlug(datos.nombre);
      const existe = await this.categoriaModel
        .findOne({ slug: data.slug, _id: { $ne: categoria._id } })
        .exec();
      if (existe) {
        throw new ConflictException('Ya existe una categoría con ese nombre.');
      }
    }

    const actualizada = await this.categoriaModel.findByIdAndUpdate(
      categoria._id,
      data,
      { new: true },
    );
    return this.map(actualizada);
  }

  async eliminar(id: string) {
    const categoria = await this.categoriaModel
      .findById(new Types.ObjectId(id))
      .exec();
    if (!categoria) {
      throw new NotFoundException('La categoría no existe.');
    }
    await this.categoriaModel.updateOne(
      { _id: categoria._id },
      { deletedAt: new Date() },
    );
    return { message: 'Categoría eliminada correctamente.' };
  }

  private map(doc: any) {
    const obj = doc.toObject();
    return { ...obj, id: doc._id.toString() };
  }
}
