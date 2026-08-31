import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ArchivosController } from './archivos.controller';
import { ArchivosService } from './archivos.service';
import { Archivo, ArchivoSchema } from '../../models/archivo.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Archivo.name, schema: ArchivoSchema },
    ]),
  ],
  controllers: [ArchivosController],
  providers: [ArchivosService],
})
export class ArchivosModule {}
