import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { GaleriasController } from './galerias.controller';
import { GaleriasService } from './galerias.service';
import { Galeria, GaleriaSchema } from '../../models/galeria.schema';
import { ImagenGaleria, ImagenGaleriaSchema } from '../../models/imagen-galeria.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Galeria.name, schema: GaleriaSchema },
      { name: ImagenGaleria.name, schema: ImagenGaleriaSchema },
    ]),
  ],
  controllers: [GaleriasController],
  providers: [GaleriasService],
})
export class GaleriasModule {}
