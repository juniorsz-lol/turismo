import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Pagina } from '../../models/pagina.schema';
import { normalizarPaginacion } from '../../common/utils/paginacion.util';
import { CrearPaginaDto } from './dto/crear-pagina.dto';
import { ActualizarPaginaDto } from './dto/actualizar-pagina.dto';

@Injectable()
export class PaginasService {
  constructor(
    @InjectModel(Pagina.name) private readonly paginaModel: Model<Pagina>,
  ) {}

  async listarPublicas() {
    const datos = await this.paginaModel
      .find({ publicada: true, deletedAt: null })
      .sort({ titulo: 1 })
      .exec();
    return datos.map((d) => this.map(d));
  }

  async listar(consulta: any) {
    const { skip, take, pagina, limite } = normalizarPaginacion(consulta);
    const filtro: Record<string, unknown> = { deletedAt: null };

    if (consulta.buscar) {
      filtro.titulo = new RegExp(consulta.buscar, 'i');
    }
    if (consulta.publicada !== undefined && consulta.publicada !== '') {
      filtro.publicada =
        consulta.publicada === 'true' || consulta.publicada === true;
    }

    const [total, datos] = await Promise.all([
      this.paginaModel.countDocuments(filtro).exec(),
      this.paginaModel
        .find(filtro)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(take)
        .exec(),
    ]);

    return {
      datos: datos.map((d) => this.map(d)),
      total,
      pagina,
      limite,
      totalPaginas: Math.ceil(total / limite),
    };
  }

  async obtenerPorSlug(slug: string) {
    const pagina = await this.paginaModel
      .findOne({ slug, publicada: true, deletedAt: null })
      .exec();
    if (!pagina) {
      throw new NotFoundException('La página no existe.');
    }
    return this.map(pagina);
  }

  async obtenerPorId(id: string) {
    const pagina = await this.paginaModel
      .findById(new Types.ObjectId(id))
      .exec();
    if (!pagina || pagina.deletedAt) {
      throw new NotFoundException('La página no existe.');
    }
    return this.map(pagina);
  }

  async crear(datos: CrearPaginaDto) {
    const existe = await this.paginaModel.findOne({ slug: datos.slug }).exec();
    if (existe) {
      throw new ConflictException('Ya existe una página con ese slug.');
    }

    const creada = await this.paginaModel.create({
      ...datos,
      publicada: datos.publicada ?? false,
    });
    return this.map(creada);
  }

  async actualizar(id: string, datos: ActualizarPaginaDto) {
    const pagina = await this.paginaModel
      .findById(new Types.ObjectId(id))
      .exec();
    if (!pagina) {
      throw new NotFoundException('La página no existe.');
    }

    if (datos.slug && datos.slug !== pagina.slug) {
      const existe = await this.paginaModel
        .findOne({ slug: datos.slug, _id: { $ne: pagina._id } })
        .exec();
      if (existe) {
        throw new ConflictException('Ya existe una página con ese slug.');
      }
    }

    const actualizada = await this.paginaModel.findByIdAndUpdate(
      pagina._id,
      datos,
      { new: true },
    );
    return this.map(actualizada);
  }

  async eliminar(id: string) {
    const pagina = await this.paginaModel
      .findById(new Types.ObjectId(id))
      .exec();
    if (!pagina) {
      throw new NotFoundException('La página no existe.');
    }
    await this.paginaModel.updateOne(
      { _id: pagina._id },
      { deletedAt: new Date(), publicada: false },
    );
    return { message: 'Página eliminada correctamente.' };
  }

  private map(doc: any) {
    const obj = doc.toObject();
    return { ...obj, id: doc._id.toString() };
  }
}
