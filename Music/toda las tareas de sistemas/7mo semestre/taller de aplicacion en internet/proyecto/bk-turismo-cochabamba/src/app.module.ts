import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './core/mongoose/database.module';
import { ModelosModule } from './core/mongoose/modelos.module';
import { SeguridadModule } from './common/seguridad.module';
import { AuthModule } from './modulos/auth/auth.module';
import { UsuariosModule } from './modulos/usuarios/usuarios.module';
import { CategoriasModule } from './modulos/categorias/categorias.module';
import { ContenidosModule } from './modulos/contenidos/contenidos.module';
import { BannersModule } from './modulos/banners/banners.module';
import { PaginasModule } from './modulos/paginas/paginas.module';
import { MensajesModule } from './modulos/mensajes/mensajes.module';
import { DashboardModule } from './modulos/dashboard/dashboard.module';
import { GaleriasModule } from './modulos/galerias/galerias.module';
import { ArchivosModule } from './modulos/archivos/archivos.module';
import { ConfiguracionModule } from './modulos/configuracion/configuracion.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'),
      serveRoot: '/uploads',
    }),
    DatabaseModule,
    ModelosModule,
    SeguridadModule,
    AuthModule,
    UsuariosModule,
    CategoriasModule,
    ContenidosModule,
    BannersModule,
    PaginasModule,
    MensajesModule,
    DashboardModule,
    GaleriasModule,
    ArchivosModule,
    ConfiguracionModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
