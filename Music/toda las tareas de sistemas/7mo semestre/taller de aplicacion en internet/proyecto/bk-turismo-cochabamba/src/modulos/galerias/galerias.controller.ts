import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolNombre } from '../../common/enums/index';
import { AuthGuard } from '../../common/guards/auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { GaleriasService } from './galerias.service';
import { CrearGaleriaDto } from './dto/crear-galeria.dto';
import { ActualizarGaleriaDto } from './dto/actualizar-galeria.dto';
import { AgregarImagenDto } from './dto/agregar-imagen.dto';

@Controller('galerias')
export class GaleriasController {
  constructor(private readonly galeriasService: GaleriasService) {}

  @Get('publicas')
  listarPublicas() {
    return this.galeriasService.listarPublicas();
  }

  @Get()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  listar(@Query() consulta: any) {
    return this.galeriasService.listar(consulta);
  }

  @Get(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  obtener(@Param('id') id: string) {
    return this.galeriasService.obtenerPorId(id);
  }

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  crear(@Body() datos: CrearGaleriaDto) {
    return this.galeriasService.crear(datos);
  }

  @Patch(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  actualizar(@Param('id') id: string, @Body() datos: ActualizarGaleriaDto) {
    return this.galeriasService.actualizar(id, datos);
  }

  @Delete(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  eliminar(@Param('id') id: string) {
    return this.galeriasService.eliminar(id);
  }

  @Post(':id/imagenes')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  agregarImagen(@Param('id') id: string, @Body() datos: AgregarImagenDto) {
    return this.galeriasService.agregarImagen(id, datos);
  }

  @Delete('imagenes/:imagenId')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  eliminarImagen(@Param('imagenId') imagenId: string) {
    return this.galeriasService.eliminarImagen(imagenId);
  }
}
