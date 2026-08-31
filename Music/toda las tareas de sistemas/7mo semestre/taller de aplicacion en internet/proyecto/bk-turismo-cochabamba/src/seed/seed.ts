import 'dotenv/config';
import mongoose, { model } from 'mongoose';
import { hashearContrasena } from '../common/utils/seguridad.util';
import { generarSlug } from '../common/utils/slug.util';
import { UsuarioSchema } from '../models/usuario.schema';
import { ConfiguracionSchema } from '../models/configuracion.schema';
import { CategoriaSchema } from '../models/categoria.schema';
import { BannerSchema } from '../models/banner.schema';
import { PaginaSchema } from '../models/pagina.schema';
import { GaleriaSchema } from '../models/galeria.schema';
import { ImagenGaleriaSchema } from '../models/imagen-galeria.schema';
import { DestinoSchema } from '../models/destino.schema';
import { NoticiaSchema } from '../models/noticia.schema';
import { PaqueteSchema } from '../models/paquete.schema';
import { AlojamientoSchema } from '../models/alojamiento.schema';
import { RestauranteSchema } from '../models/restaurante.schema';
import { OperadorSchema } from '../models/operador.schema';
import { UbicacionSchema } from '../models/ubicacion.schema';
import { DestinoTuristicoSchema } from '../models/destino-turistico.schema';
import { EtiquetaSchema } from '../models/etiqueta.schema';
import { EstadoPublicacion, RolNombre } from '../common/enums/index';

const uri =
  process.env.MONGODB_URI ??
  'mongodb://localhost:27017/turismo_cochabamba';

const UsuarioModel = model('Usuario', UsuarioSchema);
const ConfiguracionModel = model('Configuracion', ConfiguracionSchema);
const CategoriaModel = model('Categoria', CategoriaSchema);
const BannerModel = model('Banner', BannerSchema);
const PaginaModel = model('Pagina', PaginaSchema);
const GaleriaModel = model('Galeria', GaleriaSchema);
const ImagenGaleriaModel = model('ImagenGaleria', ImagenGaleriaSchema);
const DestinoModel = model('Destino', DestinoSchema);
const NoticiaModel = model('Noticia', NoticiaSchema);
const PaqueteModel = model('Paquete', PaqueteSchema);
const AlojamientoModel = model('Alojamiento', AlojamientoSchema);
const RestauranteModel = model('Restaurante', RestauranteSchema);
const OperadorModel = model('Operador', OperadorSchema);
const UbicacionModel = model('Ubicacion', UbicacionSchema);
const DestinoTuristicoModel = model('DestinoTuristico', DestinoTuristicoSchema);
const EtiquetaModel = model('Etiqueta', EtiquetaSchema);

async function main() {
  const email = process.env.ADMIN_EMAIL ?? 'admin@turismo.local';
  const contrasena = process.env.ADMIN_PASSWORD ?? 'Admin123*';
  const nombre = process.env.ADMIN_NOMBRE ?? 'Administrador';

  const usuario = await UsuarioModel.findOneAndUpdate(
    { email },
    { $set: { nombre, rol: RolNombre.ADMIN, activo: true } },
    { upsert: true, new: true },
  ).exec();

  if (!usuario) {
    const creado = await UsuarioModel.create({
      nombre,
      email,
      contrasena: hashearContrasena(contrasena),
      rol: RolNombre.ADMIN,
      activo: true,
    });
    console.log(`Usuario administrador listo: ${email}`);
  } else {
    const [salt, hash] = usuario.contrasena.split(':');
    if (!salt || !hash) {
      await UsuarioModel.updateOne(
        { _id: usuario._id },
        { contrasena: hashearContrasena(contrasena) },
      );
    }
    console.log(`Usuario administrador actualizado: ${email}`);
  }

  const admin = await UsuarioModel.findOne({ email }).exec();

  if (!admin) {
    throw new Error('No se pudo encontrar o crear el usuario administrador.');
  }

  await ConfiguracionModel.findOneAndUpdate(
    {},
    {
      $set: {
        nombreSitio: 'Turismo de Cochabamba',
        descripcion:
          'Sistema CMS para administrar información turística, publicaciones y contacto.',
        telefono: '591-4-000000',
        celular: '70000000',
        email: 'info@turismocochabamba.bo',
        direccion: 'Cochabamba, Bolivia',
        whatsapp: '70000000',
        horarioAtencion: 'Lunes a Viernes de 08:00 a 18:00',
        facebook: 'https://facebook.com/turismocochabamba',
        instagram: 'https://instagram.com/turismocochabamba',
        youtube: 'https://youtube.com/@turismocochabamba',
        tiktok: 'https://tiktok.com/@turismocochabamba',
        googleMaps: 'https://www.google.com/maps/place/Cochabamba,+Bolivia',
        seoTitulo: 'Turismo de Cochabamba',
        seoDescripcion: 'Portal turístico oficial de Cochabamba.',
        activo: true,
      },
    },
    { upsert: true, new: true },
  ).exec();

  const categoriaNaturaleza = await CategoriaModel.findOneAndUpdate(
    { slug: 'naturaleza-y-aventura' },
    {
      $set: {
        nombre: 'Naturaleza y aventura',
        descripcion: 'Destinos y actividades de contacto con la naturaleza.',
        activo: true,
      },
    },
    { upsert: true, new: true },
  ).exec();

  const categoriaCultura = await CategoriaModel.findOneAndUpdate(
    { slug: 'cultura-y-servicios' },
    {
      $set: {
        nombre: 'Cultura y servicios',
        descripcion: 'Servicios, gastronomía y experiencias locales.',
        activo: true,
      },
    },
    { upsert: true, new: true },
  ).exec();

  const bannersData = [
    {
      titulo: 'Descubre Cochabamba',
      subtitulo: 'La ciudad jardín de Bolivia te espera.',
      enlace: '/destinos',
      textoBoton: 'Ver destinos',
      activo: true,
      orden: 1,
    },
    {
      titulo: 'Cristo de la Concordia',
      subtitulo: 'Uno de los monumentos más emblemáticos de Sudamérica.',
      enlace: '/paquetes',
      textoBoton: 'Ver paquetes',
      activo: true,
      orden: 2,
    },
    {
      titulo: 'Cultura y Tradición',
      subtitulo: 'Descubre la riqueza cultural del valle cochabambino.',
      enlace: '/noticias',
      textoBoton: 'Explorar',
      activo: true,
      orden: 3,
    },
  ];

  for (const b of bannersData) {
    await BannerModel.findOneAndUpdate(
      { titulo: b.titulo },
      { $set: b },
      { upsert: true, new: true },
    ).exec();
  }

  const paginasData = [
    {
      titulo: 'Quiénes somos',
      slug: 'quienes-somos',
      contenido: 'Página informativa base del sistema.',
      publicada: true,
    },
    {
      titulo: 'Sobre nosotros',
      slug: 'sobre-nosotros',
      contenido:
        'Información detallada de la organización encargada del desarrollo y promoción del turismo regional en Cochabamba.',
      publicada: true,
    },
    {
      titulo: 'Cochabamba',
      slug: 'cochabamba-info',
      contenido:
        'Cochabamba es la cuna de la cultura valluna boliviana, conocida como la ciudad jardín de los valles bolivianos.',
      publicada: true,
    },
    {
      titulo: 'Servicios',
      slug: 'servicios-info',
      contenido:
        'Conoce los servicios turísticos, médicos, bancarios, de transporte y hoteleros disponibles para garantizar tu mejor estadía.',
      publicada: true,
    },
    {
      titulo: 'Preguntas frecuentes',
      slug: 'preguntas-frecuentes',
      contenido:
        'Encuentra respuestas claras sobre la mejor época para viajar, clima, vestimenta adecuada y medios de transporte recomendados.',
      publicada: true,
    },
  ];

  for (const p of paginasData) {
    await PaginaModel.findOneAndUpdate(
      { slug: p.slug },
      { $set: p },
      { upsert: true, new: true },
    ).exec();
  }

  const galeria = await GaleriaModel.findOneAndUpdate(
    { slug: 'galeria-principal' },
    {
      $set: {
        titulo: 'Galería principal',
        descripcion: 'Imágenes iniciales del proyecto turístico.',
        activa: true,
      },
    },
    { upsert: true, new: true },
  ).exec();

  await ImagenGaleriaModel.findOneAndUpdate(
    { galeriaId: galeria._id },
    {
      $set: {
        galeriaId: galeria._id,
        url: '/uploads/galeria/cochabamba-1.jpg',
        alt: 'Cochabamba vista general',
        orden: 1,
      },
    },
    { upsert: true, new: true },
  ).exec();

  const slugBienvenido = generarSlug('Bienvenido a Cochabamba');
  await DestinoModel.findOneAndUpdate(
    { slug: slugBienvenido },
    {
      $set: {
        titulo: 'Bienvenido a Cochabamba',
        resumen: 'Destino base del CMS.',
        descripcion: 'Contenido inicial de ejemplo para el sistema turístico.',
        estado: EstadoPublicacion.PUBLICADO,
        destacado: true,
        orden: 1,
        categoriaId: categoriaNaturaleza._id,
        usuarioId: admin._id,
      },
    },
    { upsert: true, new: true },
  ).exec();

  const paquetesData = [
    {
      titulo: 'Tour Valle Alto de Cochabamba',
      resumen: 'Conoce los pueblos históricos del valle alto cochabambino.',
      descripcion:
        'Un recorrido inolvidable por Tarata, Cliza y Punata, conociendo su arquitectura colonial y su gastronomía tradicional.',
      duracion: '2 días / 1 noche',
      precio: 250.0,
      itinerario:
        'Día 1: Salida desde Cochabamba, visita a Tarata y su plaza colonial. Día 2: Recorrido por Punata y sus viñedos, retorno por la tarde.',
      serviciosIncluidos:
        'Transporte privado, Guía certificado, Alimentación completa, Hospedaje confortable.',
      categoriaId: categoriaNaturaleza._id,
      usuarioId: admin._id,
    },
    {
      titulo: 'Lago Corani y Villa Tunari',
      resumen: 'Naturaleza, selva y lagunas cristalinas.',
      descripcion:
        'Disfruta del Lago Corani en medio de montañas y la exuberante selva del Parque Nacional Carrasco en Villa Tunari.',
      duracion: '2 días / 1 noche',
      precio: 180.0,
      itinerario:
        'Día 1: Lago Corani, navegación y senderismo. Día 2: Villa Tunari, parques naturales y puentes colgantes.',
      serviciosIncluidos:
        'Transporte, Guía local experto, 1 noche de hospedaje, Alimentación completa.',
      categoriaId: categoriaNaturaleza._id,
      usuarioId: admin._id,
    },
  ];

  for (const p of paquetesData) {
    await PaqueteModel.findOneAndUpdate(
      { slug: generarSlug(p.titulo) },
      {
        $set: {
          ...p,
          slug: generarSlug(p.titulo),
          estado: EstadoPublicacion.PUBLICADO,
          destacado: true,
        },
      },
      { upsert: true, new: true },
    ).exec();
  }

  const alojamiento = await AlojamientoModel.findOneAndUpdate(
    { slug: generarSlug('Hotel Camino Plaza') },
    {
      $set: {
        titulo: 'Hotel Camino Plaza',
        resumen: 'Hospedaje céntrico en el corazón de Cochabamba.',
        descripcion:
          'Un hotel moderno y confortable a pocos pasos de la plaza principal de Cochabamba.',
        estado: EstadoPublicacion.PUBLICADO,
        orden: 1,
        categoriaId: categoriaCultura._id,
        usuarioId: admin._id,
      },
    },
    { upsert: true, new: true },
  ).exec();

  const restaurante = await RestauranteModel.findOneAndUpdate(
    { slug: generarSlug('La Cantonata') },
    {
      $set: {
        titulo: 'La Cantonata',
        resumen: 'Cocina italiana y repostería artesanal en Cochabamba.',
        descripcion:
          'Ofrecemos los mejores platos italianos y repostería artesanal en un ambiente cálido y acogedor en el centro de la ciudad.',
        estado: EstadoPublicacion.PUBLICADO,
        orden: 1,
        categoriaId: categoriaCultura._id,
        usuarioId: admin._id,
      },
    },
    { upsert: true, new: true },
  ).exec();

  const operador = await OperadorModel.findOneAndUpdate(
    { slug: generarSlug('Andes Travel Cochabamba') },
    {
      $set: {
        titulo: 'Andes Travel Cochabamba',
        resumen: 'Operadora turística líder y oficial de Cochabamba.',
        descripcion:
          'Expertos organizando expediciones seguras, turismo cultural, aventura y tours a medida por los valles y la selva cochabambina.',
        estado: EstadoPublicacion.PUBLICADO,
        orden: 1,
        categoriaId: categoriaCultura._id,
        usuarioId: admin._id,
      },
    },
    { upsert: true, new: true },
  ).exec();

  const slugGuia = generarSlug('Guía de servicios locales');
  await NoticiaModel.findOneAndUpdate(
    { slug: slugGuia },
    {
      $set: {
        titulo: 'Guía de servicios locales',
        resumen: 'Noticia base para mostrar el módulo de publicaciones.',
        descripcion: 'Contenido de ejemplo para noticias y anuncios.',
        estado: EstadoPublicacion.BORRADOR,
        orden: 1,
        categoriaId: categoriaCultura._id,
        usuarioId: admin._id,
      },
    },
    { upsert: true, new: true },
  ).exec();

  const ubicacionesData = [
    {
      nombre: 'Cochabamba',
      direccion: 'Cochabamba, Bolivia',
      ciudad: 'Cochabamba',
      departamento: 'Cochabamba',
      pais: 'Bolivia',
      latitud: -17.3895,
      longitud: -66.1568,
    },
    {
      nombre: 'Lago Corani',
      direccion: 'Lago Corani',
      departamento: 'Cochabamba',
      pais: 'Bolivia',
    },
    {
      nombre: 'Villa Tunari',
      direccion: 'Villa Tunari',
      departamento: 'Cochabamba',
      pais: 'Bolivia',
    },
  ];

  for (const u of ubicacionesData) {
    await UbicacionModel.findOneAndUpdate(
      { nombre: u.nombre },
      { $set: u },
      { upsert: true, new: true },
    ).exec();
  }

  await DestinoTuristicoModel.findOneAndUpdate(
    { slug: 'cochabamba' },
    {
      $set: {
        nombre: 'Cochabamba',
        descripcion:
          'La ciudad jardín de Bolivia, centro cultural y gastronómico del valle central.',
      },
    },
    { upsert: true, new: true },
  ).exec();

  const etiquetas = [
    'Ecoturismo',
    'Aventura',
    'Cultura',
    'Familia',
    'Naturaleza',
    'Gastronomía',
    'Historia',
    'Valle',
  ];

  for (const et of etiquetas) {
    await EtiquetaModel.findOneAndUpdate(
      { slug: generarSlug(et) },
      { $set: { nombre: et } },
      { upsert: true, new: true },
    ).exec();
  }

  console.log('Seed completado correctamente para Turismo de Cochabamba.');
}

async function bootstrap() {
  try {
    await mongoose.connect(uri);
    console.log('Conectado a MongoDB');
    await main();
  } catch (error) {
    console.error(error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

void bootstrap();
