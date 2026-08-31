import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Archivo } from '../../models/archivo.schema';
import { normalizarPaginacion } from '../../common/utils/paginacion.util';

@Injectable()
export class ArchivosService {
  constructor(
    @InjectModel(Archivo.name) private readonly archivoModel: Model<Archivo>,
  ) {}

  async subir(file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('No se recibió ningún archivo.');
    }

    const url = `/uploads/${file.filename}`;

    const creado = await this.archivoModel.create({
      nombre: file.originalname,
      url,
      mimeType: file.mimetype,
      tamano: file.size,
    });

    return {
      ...creado.toObject(),
      id: creado._id.toString(),
    };
  }

  async listar(consulta: any) {
    const { skip, take, pagina, limite } = normalizarPaginacion(consulta);
    const [total, datos] = await Promise.all([
      this.archivoModel.countDocuments().exec(),
      this.archivoModel
        .find({})
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(take)
        .exec(),
    ]);

    return {
      datos: datos.map((d) => ({ ...d.toObject(), id: d._id.toString() })),
      total,
      pagina,
      limite,
      totalPaginas: Math.ceil(total / limite),
    };
  }

  async eliminar(id: string) {
    const archivo = await this.archivoModel
      .findById(new Types.ObjectId(id))
      .exec();
    if (!archivo) {
      throw new NotFoundException('El archivo no existe.');
    }
    await this.archivoModel.deleteOne({ _id: archivo._id });
    return { message: 'Archivo eliminado correctamente.' };
  }

  async crearRegistro(datos: any) {
    const creado = await this.archivoModel.create({
      nombre: datos.nombre,
      url: datos.url,
      mimeType: datos.mimeType ?? 'application/octet-stream',
      tamano: datos.tamano ?? 0,
    });
    return { ...creado.toObject(), id: creado._id.toString() };
  }
}
