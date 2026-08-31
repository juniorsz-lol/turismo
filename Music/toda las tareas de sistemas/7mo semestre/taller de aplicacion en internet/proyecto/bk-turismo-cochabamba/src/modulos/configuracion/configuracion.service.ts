import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Configuracion } from '../../models/configuracion.schema';

@Injectable()
export class ConfiguracionService {
  constructor(
    @InjectModel(Configuracion.name)
    private readonly configuracionModel: Model<Configuracion>,
  ) {}

  async getConfiguracion() {
    const config = await this.configuracionModel.findOne().sort({ createdAt: 1 }).exec();

    if (!config) {
      return this.crearPorDefecto();
    }
    return this.mapConfig(config);
  }

  async updateConfiguracion(datos: any) {
    const existing = await this.configuracionModel.findOne().sort({ createdAt: 1 }).exec();

    if (existing) {
      const actualizado = await this.configuracionModel.findByIdAndUpdate(
        existing._id,
        datos,
        { new: true },
      );
      return this.mapConfig(actualizado);
    }

    const creado = await this.configuracionModel.create(datos);
    return this.mapConfig(creado);
  }

  private async crearPorDefecto() {
    const config = await this.configuracionModel.create({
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
    });
    return this.mapConfig(config);
  }

  private mapConfig(doc: any) {
    const obj = doc.toObject();
    return { ...obj, id: doc._id.toString() };
  }
}
