import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { EstadoPublicacion, TipoContenido } from '../../common/enums/index';
import { generarSlug } from '../../common/utils/slug.util';
import { normalizarPaginacion } from '../../common/utils/paginacion.util';
import { Destino } from '../../models/destino.schema';
import { Paquete } from '../../models/paquete.schema';
import { Alojamiento } from '../../models/alojamiento.schema';
import { Restaurante } from '../../models/restaurante.schema';
import { Operador } from '../../models/operador.schema';
import { Noticia } from '../../models/noticia.schema';
import { CrearContenidoDto } from './dto/crear-contenido.dto';
import { ActualizarContenidoDto } from './dto/actualizar-contenido.dto';
import { ConsultaContenidoDto } from './dto/consulta-contenido.dto';

type ModeloContenido = Model<Destino | Paquete | Alojamiento | Restaurante | Operador | Noticia>;

type ModelosContenido = Partial<Record<TipoContenido, ModeloContenido>>;

@Injectable()
export class ContenidosService {
  private readonly modelos: ModelosContenido;

  constructor(
    @InjectModel(Destino.name) private readonly destinoModel: Model<Destino>,
    @InjectModel(Paquete.name) private readonly paqueteModel: Model<Paquete>,
    @InjectModel(Alojamiento.name) private readonly alojamientoModel: Model<Alojamiento>,
    @InjectModel(Restaurante.name) private readonly restauranteModel: Model<Restaurante>,
    @InjectModel(Operador.name) private readonly operadorModel: Model<Operador>,
    @InjectModel(Noticia.name) private readonly noticiaModel: Model<Noticia>,
  ) {
    this.modelos = {
      [TipoContenido.DESTINO]: this.destinoModel,
      [TipoContenido.PAQUETE]: this.paqueteModel,
      [TipoContenido.ALOJAMIENTO]: this.alojamientoModel,
      [TipoContenido.RESTAURANTE]: this.restauranteModel,
      [TipoContenido.OPERADOR]: this.operadorModel,
      [TipoContenido.NOTICIA]: this.noticiaModel,
    };
  }

  private getModelo(tipo: TipoContenido): ModeloContenido {
    const modelo = this.modelos[tipo];
    if (!modelo) {
      throw new BadRequestException(`Tipo de contenido inválido: ${tipo}`);
    }
    return modelo;
  }

  async listarPublicos(consulta: ConsultaContenidoDto) {
    return this.listar(consulta, true);
  }

  async listarAdmin(consulta: ConsultaContenidoDto) {
    return this.listar(consulta, false);
  }

  private async listar(consulta: ConsultaContenidoDto, publico: boolean) {
    const { skip, take, pagina, limite } = normalizarPaginacion(consulta);
    const tipo = consulta.tipo;

    if (tipo) {
      const resultado = await this.listarPorTipo(
        tipo,
        publico,
        consulta,
        skip,
        take,
      );
      return { ...resultado, pagina, limite };
    }

    const llamadas = Object.keys(this.modelos).map((t) =>
      this.listarPorTipo(
        t as TipoContenido,
        publico,
        consulta,
        skip,
        take,
      ),
    );

    const resultados = await Promise.all(llamadas);
    const datos = resultados.flatMap((r) => r.datos);
    const total = resultados.reduce((acc, r) => acc + r.total, 0);

    return { datos, total, pagina, limite, totalPaginas: Math.ceil(total / limite) };
  }

  private async listarPorTipo(
    tipo: TipoContenido,
    publico: boolean,
    consulta: ConsultaContenidoDto,
    skip: number,
    take: number,
  ) {
    const modelo = this.getModelo(tipo);
    const filtro: Record<string, unknown> = { deletedAt: null };

    if (publico) {
      filtro.estado = EstadoPublicacion.PUBLICADO;
    } else if (consulta.estado) {
      filtro.estado = consulta.estado;
    }

    if (consulta.buscar) {
      filtro.titulo = new RegExp(consulta.buscar, 'i');
    }

    if (consulta.destacado !== undefined) {
      filtro.destacado = consulta.destacado;
    }

    if (consulta.categoriaId) {
      filtro.categoriaId = new Types.ObjectId(consulta.categoriaId);
    }

    const [total, datosRaw] = await Promise.all([
      modelo.countDocuments(filtro).exec(),
      modelo
        .find(filtro)
        .populate('categoriaId')
        .populate('usuarioId', 'nombre email rol')
        .populate('galeriaId')
        .populate('ubicacionId')
        .populate('destinoId')
        .populate('imagenes')
        .populate('etiquetas')
        .sort({ orden: 1, createdAt: -1 })
        .skip(skip)
        .limit(take)
        .exec(),
    ]);

    const datos = datosRaw.map((d: any) => ({ ...this.mapContenido(d), tipo }));

    return { datos, total };
  }

  async obtenerPublicoPorSlug(slug: string) {
    const todos = Object.values(TipoContenido).filter(
      (t) => t !== TipoContenido.PAGINA,
    );

    for (const t of todos) {
      const modelo = this.modelos[t];
      if (!modelo) continue;
      const contenido = await modelo
        .findOne({
          slug,
          estado: EstadoPublicacion.PUBLICADO,
          deletedAt: null,
        })
        .populate('categoriaId')
        .populate('galeriaId')
        .populate('ubicacionId')
        .populate('destinoId')
        .populate('imagenes')
        .populate('etiquetas')
        .exec();

      if (contenido) {
        return { ...this.mapContenido(contenido as any), tipo: t };
      }
    }

    throw new NotFoundException('El contenido no existe o no está publicado.');
  }

  async obtenerPorId(id: string, tipo?: TipoContenido) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('ID inválido.');
    }

    const tipos = tipo
      ? [tipo]
      : Object.values(TipoContenido).filter((t) => t !== TipoContenido.PAGINA);

    for (const t of tipos) {
      const modelo = this.modelos[t];
      if (!modelo) continue;
      const contenido = await modelo
        .findOne({ _id: new Types.ObjectId(id), deletedAt: null })
        .populate('categoriaId')
        .populate('galeriaId')
        .populate('ubicacionId')
        .populate('destinoId')
        .populate('imagenes')
        .populate('etiquetas')
        .exec();

      if (contenido) {
        return { ...this.mapContenido(contenido as any), tipo: t };
      }
    }

    throw new NotFoundException('El contenido no existe.');
  }

  async crear(datos: CrearContenidoDto) {
    const modelo = this.getModelo(datos.tipo);
    const slug = generarSlug(datos.titulo);

    const existe = await (modelo as any).findOne({ slug }).exec();
    if (existe) {
      throw new ConflictException(
        'Ya existe contenido con ese título (slug duplicado).',
      );
    }

    const data: Record<string, unknown> = {
      titulo: datos.titulo,
      slug,
      resumen: datos.resumen,
      descripcion: datos.descripcion,
      imagenPortada: datos.imagenPortada,
      estado: datos.estado ?? EstadoPublicacion.BORRADOR,
      destacado: datos.destacado ?? false,
      orden: datos.orden ?? 0,
      seoTitulo: datos.seoTitulo,
      seoDescripcion: datos.seoDescripcion,
      seoPalabrasClave: datos.seoPalabrasClave,
      fechaPublicacion:
        datos.estado === EstadoPublicacion.PUBLICADO ? new Date() : undefined,
    };

    if (datos.categoriaId) data.categoriaId = new Types.ObjectId(datos.categoriaId);
    if (datos.galeriaId) data.galeriaId = new Types.ObjectId(datos.galeriaId);
    if (datos.ubicacionId) data.ubicacionId = new Types.ObjectId(datos.ubicacionId);
    if (datos.destinoId) data.destinoId = new Types.ObjectId(datos.destinoId);

    if (datos.tipo === TipoContenido.PAQUETE) {
      data.duracion = datos.duracion;
      data.precio = datos.precio;
      data.itinerario = datos.itinerario;
      data.serviciosIncluidos = datos.serviciosIncluidos;
    }

    if (Array.isArray(datos.etiquetas) && datos.etiquetas.length > 0) {
      data.etiquetas = datos.etiquetas.map((e) => new Types.ObjectId(e));
    }

    const creado = await (modelo as any).create(data);
    return { ...this.mapContenido(creado as any), tipo: datos.tipo };
  }

  async actualizar(id: string, datos: ActualizarContenidoDto) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('ID inválido.');
    }

    const resultados = await Promise.all(
      objectValuesNoPagina().map(async (t) => {
        const modelo = this.modelos[t];
        const existente = await (modelo as any)
          .findOne({ _id: new Types.ObjectId(id), deletedAt: null })
          .exec();
        return existente ? { tipo: t, existente, modelo } : null;
      }),
    );

    const match = resultados.find((r) => r);
    if (!match) {
      throw new NotFoundException('El contenido no existe.');
    }

    const { modelo, existente, tipo } = match;

    const data: Record<string, unknown> = { ...datos };

    if (datos.titulo && datos.titulo !== existente.titulo) {
      data.slug = generarSlug(datos.titulo);
    }

    if (datos.estado === EstadoPublicacion.PUBLICADO && !existente.fechaPublicacion) {
      data.fechaPublicacion = new Date();
    }

    if (datos.categoriaId) data.categoriaId = new Types.ObjectId(datos.categoriaId);
    if (datos.galeriaId) data.galeriaId = new Types.ObjectId(datos.galeriaId);
    if (datos.ubicacionId) data.ubicacionId = new Types.ObjectId(datos.ubicacionId);
    if (datos.destinoId) data.destinoId = new Types.ObjectId(datos.destinoId);

    if (Array.isArray(datos.etiquetas)) {
      data.etiquetas = datos.etiquetas.map((e) => new Types.ObjectId(e));
    }

    const actualizado = await (modelo as any).findByIdAndUpdate(
      id,
      data,
      { new: true },
    );
    return { ...this.mapContenido(actualizado as any), tipo };
  }

  async eliminar(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('ID inválido.');
    }

    const resultados = await Promise.all(
      objectValuesNoPagina().map(async (t) => {
        const modelo = this.modelos[t];
        if (!modelo) return null;
        const existente = await (modelo as any)
          .findOne({ _id: new Types.ObjectId(id), deletedAt: null })
          .exec();
        return existente ? { modelo, existente } : null;
      }),
    );

    const match = resultados.find((r) => r);
    if (!match) {
      throw new NotFoundException('El contenido no existe.');
    }

    await match.modelo.updateOne(
      { _id: new Types.ObjectId(id) },
      { deletedAt: new Date() },
    );
    return { message: 'Contenido eliminado correctamente.' };
  }

  private mapContenido(doc: any) {
    const obj = doc.toObject();
    return { ...obj, id: doc._id.toString() };
  }
}

function objectValuesNoPagina(): TipoContenido[] {
  return Object.values(TipoContenido).filter(
    (t) => t !== TipoContenido.PAGINA,
  );
}
