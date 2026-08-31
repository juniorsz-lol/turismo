import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PaginasController } from './paginas.controller';
import { PaginasService } from './paginas.service';
import { Pagina, PaginaSchema } from '../../models/pagina.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Pagina.name, schema: PaginaSchema },
    ]),
  ],
  controllers: [PaginasController],
  providers: [PaginasService],
})
export class PaginasModule {}
