import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Galeria } from '../../models/galeria.schema';
import { ImagenGaleria } from '../../models/imagen-galeria.schema';
import { normalizarPaginacion } from '../../common/utils/paginacion.util';
import { generarSlug } from '../../common/utils/slug.util';
import { CrearGaleriaDto } from './dto/crear-galeria.dto';
import { ActualizarGaleriaDto } from './dto/actualizar-galeria.dto';
import { AgregarImagenDto } from './dto/agregar-imagen.dto';

@Injectable()
export class GaleriasService {
  constructor(
    @InjectModel(Galeria.name) private readonly galeriaModel: Model<Galeria>,
    @InjectModel(ImagenGaleria.name)
    private readonly imagenGaleriaModel: Model<ImagenGaleria>,
  ) {}

  async listarPublicas() {
    const datos = await this.galeriaModel
      .find({ activa: true, deletedAt: null })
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

    const [total, datos] = await Promise.all([
      this.galeriaModel.countDocuments(filtro).exec(),
      this.galeriaModel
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

  async obtenerPorId(id: string) {
    const galeria = await this.galeriaModel
      .findOne({ _id: new Types.ObjectId(id), deletedAt: null })
      .exec();
    if (!galeria) {
      throw new NotFoundException('La galería no existe.');
    }

    const imagenes = await this.imagenGaleriaModel
      .find({ galeriaId: galeria._id })
      .sort({ orden: 1 })
      .exec();

    return {
      ...this.map(galeria),
      imagenes: imagenes.map((img) => img.toObject()),
    };
  }

  async crear(datos: CrearGaleriaDto) {
    const slug = generarSlug(datos.titulo);
    const existe = await this.galeriaModel.findOne({ slug }).exec();
    if (existe) {
      throw new ConflictException('Ya existe una galería con ese título.');
    }

    const creada = await this.galeriaModel.create({
      ...datos,
      slug,
    });
    return this.map(creada);
  }

  async actualizar(id: string, datos: ActualizarGaleriaDto) {
    const galeria = await this.galeriaModel
      .findById(new Types.ObjectId(id))
      .exec();
    if (!galeria) {
      throw new NotFoundException('La galería no existe.');
    }

    const data: any = { ...datos };

    if (datos.titulo && datos.titulo !== galeria.titulo) {
      data.slug = generarSlug(datos.titulo);
    }

    const actualizada = await this.galeriaModel.findByIdAndUpdate(
      galeria._id,
      data,
      { new: true },
    );
    return this.map(actualizada);
  }

  async eliminar(id: string) {
    const galeria = await this.galeriaModel
      .findById(new Types.ObjectId(id))
      .exec();
    if (!galeria) {
      throw new NotFoundException('La galería no existe.');
    }
    await this.galeriaModel.updateOne(
      { _id: galeria._id },
      { deletedAt: new Date(), activa: false },
    );
    return { message: 'Galería eliminada correctamente.' };
  }

  async agregarImagen(id: string, datos: AgregarImagenDto) {
    const galeria = await this.galeriaModel
      .findById(new Types.ObjectId(id))
      .exec();
    if (!galeria) {
      throw new NotFoundException('La galería no existe.');
    }

    const imagen = await this.imagenGaleriaModel.create({
      galeriaId: galeria._id,
      url: datos.url,
      alt: datos.alt ?? null,
      orden: datos.orden ?? 0,
    });

    return imagen.toObject();
  }

  async eliminarImagen(imagenId: string) {
    const imagen = await this.imagenGaleriaModel
      .findById(new Types.ObjectId(imagenId))
      .exec();
    if (!imagen) {
      throw new NotFoundException('La imagen no existe.');
    }
    await this.imagenGaleriaModel.deleteOne({ _id: imagen._id });
    return { message: 'Imagen eliminada correctamente.' };
  }

  private map(doc: any) {
    const obj = doc.toObject();
    return { ...obj, id: doc._id.toString() };
  }
}
