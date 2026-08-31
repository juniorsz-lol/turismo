import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfiguracionController } from './configuracion.controller';
import { ConfiguracionService } from './configuracion.service';
import { Configuracion, ConfiguracionSchema } from '../../models/configuracion.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Configuracion.name, schema: ConfiguracionSchema },
    ]),
  ],
  controllers: [ConfiguracionController],
  providers: [ConfiguracionService],
})
export class ConfiguracionModule {}
