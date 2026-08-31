import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Banner } from '../../models/banner.schema';
import { normalizarPaginacion } from '../../common/utils/paginacion.util';
import { CrearBannerDto } from './dto/crear-banner.dto';
import { ActualizarBannerDto } from './dto/actualizar-banner.dto';
import { ConsultaBannerDto } from './dto/consulta-banner.dto';

@Injectable()
export class BannersService {
  constructor(
    @InjectModel(Banner.name) private readonly bannerModel: Model<Banner>,
  ) {}

  async listarPublicos(consulta: ConsultaBannerDto) {
    const ahora = new Date();
    const filtro: Record<string, unknown> = {
      activo: true,
      deletedAt: null,
      $or: [{ inicioAt: null }, { inicioAt: { $lte: ahora } }],
      $and: [{ finAt: null }, { finAt: { $gte: ahora } }],
    };

    const datos = await this.bannerModel
      .find(filtro)
      .sort({ orden: 1 })
      .exec();

    return datos.map((d) => this.map(d));
  }

  async listarAdmin(consulta: ConsultaBannerDto) {
    const { skip, take, pagina, limite } = normalizarPaginacion(consulta);
    const filtro: Record<string, unknown> = { deletedAt: null };

    if (consulta.activo !== undefined) {
      filtro.activo = consulta.activo;
    }

    const [total, datos] = await Promise.all([
      this.bannerModel.countDocuments(filtro).exec(),
      this.bannerModel
        .find(filtro)
        .sort({ orden: 1 })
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
    const banner = await this.bannerModel
      .findOne({ _id: new Types.ObjectId(id), deletedAt: null })
      .exec();
    if (!banner) {
      throw new NotFoundException('El banner no existe.');
    }
    return this.map(banner);
  }

  async crear(datos: CrearBannerDto) {
    const creado = await this.bannerModel.create({
      ...datos,
      orden: datos.orden ?? 0,
      activo: datos.activo ?? true,
      inicioAt: datos.inicioAt ? new Date(datos.inicioAt) : undefined,
      finAt: datos.finAt ? new Date(datos.finAt) : undefined,
    });
    return this.map(creado);
  }

  async actualizar(id: string, datos: ActualizarBannerDto) {
    const banner = await this.bannerModel
      .findById(new Types.ObjectId(id))
      .exec();
    if (!banner) {
      throw new NotFoundException('El banner no existe.');
    }

    const data: Record<string, unknown> = { ...datos };
    if (datos.inicioAt) data.inicioAt = new Date(datos.inicioAt);
    if (datos.finAt) data.finAt = new Date(datos.finAt);

    const actualizado = await this.bannerModel.findByIdAndUpdate(
      banner._id,
      data,
      { new: true },
    );
    return this.map(actualizado);
  }

  async eliminar(id: string) {
    const banner = await this.bannerModel
      .findById(new Types.ObjectId(id))
      .exec();
    if (!banner) {
      throw new NotFoundException('El banner no existe.');
    }
    await this.bannerModel.updateOne(
      { _id: banner._id },
      { deletedAt: new Date(), activo: false },
    );
    return { message: 'Banner eliminado correctamente.' };
  }

  private map(doc: any) {
    const obj = doc.toObject();
    return { ...obj, id: doc._id.toString() };
  }
}
