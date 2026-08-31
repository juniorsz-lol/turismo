import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Configuracion, ConfiguracionSchema } from '../../models/configuracion.schema';
import { Usuario, UsuarioSchema } from '../../models/usuario.schema';
import { Categoria, CategoriaSchema } from '../../models/categoria.schema';
import { Ubicacion, UbicacionSchema } from '../../models/ubicacion.schema';
import { DestinoTuristico, DestinoTuristicoSchema } from '../../models/destino-turistico.schema';
import { Archivo, ArchivoSchema } from '../../models/archivo.schema';
import { Etiqueta, EtiquetaSchema } from '../../models/etiqueta.schema';
import { Destino, DestinoSchema } from '../../models/destino.schema';
import { Paquete, PaqueteSchema } from '../../models/paquete.schema';
import { Alojamiento, AlojamientoSchema } from '../../models/alojamiento.schema';
import { Restaurante, RestauranteSchema } from '../../models/restaurante.schema';
import { Operador, OperadorSchema } from '../../models/operador.schema';
import { Noticia, NoticiaSchema } from '../../models/noticia.schema';
import { ImagenContenido, ImagenContenidoSchema } from '../../models/imagen-contenido.schema';
import { Banner, BannerSchema } from '../../models/banner.schema';
import { Pagina, PaginaSchema } from '../../models/pagina.schema';
import { MensajeContacto, MensajeContactoSchema } from '../../models/mensaje-contacto.schema';
import { RespuestaMensaje, RespuestaMensajeSchema } from '../../models/respuesta-mensaje.schema';
import { Galeria, GaleriaSchema } from '../../models/galeria.schema';
import { ImagenGaleria, ImagenGaleriaSchema } from '../../models/imagen-galeria.schema';
import { Auditoria, AuditoriaSchema } from '../../models/auditoria.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Configuracion.name, schema: ConfiguracionSchema },
      { name: Usuario.name, schema: UsuarioSchema },
      { name: Categoria.name, schema: CategoriaSchema },
      { name: Ubicacion.name, schema: UbicacionSchema },
      { name: DestinoTuristico.name, schema: DestinoTuristicoSchema },
      { name: Archivo.name, schema: ArchivoSchema },
      { name: Etiqueta.name, schema: EtiquetaSchema },
      { name: Destino.name, schema: DestinoSchema },
      { name: Paquete.name, schema: PaqueteSchema },
      { name: Alojamiento.name, schema: AlojamientoSchema },
      { name: Restaurante.name, schema: RestauranteSchema },
      { name: Operador.name, schema: OperadorSchema },
      { name: Noticia.name, schema: NoticiaSchema },
      { name: ImagenContenido.name, schema: ImagenContenidoSchema },
      { name: Banner.name, schema: BannerSchema },
      { name: Pagina.name, schema: PaginaSchema },
      { name: MensajeContacto.name, schema: MensajeContactoSchema },
      { name: RespuestaMensaje.name, schema: RespuestaMensajeSchema },
      { name: Galeria.name, schema: GaleriaSchema },
      { name: ImagenGaleria.name, schema: ImagenGaleriaSchema },
      { name: Auditoria.name, schema: AuditoriaSchema },
    ]),
  ],
  exports: [MongooseModule],
})
export class ModelosModule {}
