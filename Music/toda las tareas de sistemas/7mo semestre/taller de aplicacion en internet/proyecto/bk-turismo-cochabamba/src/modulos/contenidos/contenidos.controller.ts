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
import { ContenidosService } from './contenidos.service';
import { CrearContenidoDto } from './dto/crear-contenido.dto';
import { ActualizarContenidoDto } from './dto/actualizar-contenido.dto';
import { ConsultaContenidoDto } from './dto/consulta-contenido.dto';

@Controller('contenidos')
export class ContenidosController {
  constructor(private readonly contenidosService: ContenidosService) {}

  @Get('publicos')
  listarPublicos(@Query() consulta: ConsultaContenidoDto) {
    return this.contenidosService.listarPublicos(consulta);
  }

  @Get('publicos/:slug')
  obtenerPublicoPorSlug(@Param('slug') slug: string) {
    return this.contenidosService.obtenerPublicoPorSlug(slug);
  }

  @Get()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  listarAdmin(@Query() consulta: ConsultaContenidoDto) {
    return this.contenidosService.listarAdmin(consulta);
  }

  @Get('obtener/:id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  obtener(@Param('id') id: string, @Query('tipo') tipo?: any) {
    return this.contenidosService.obtenerPorId(id, tipo);
  }

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  crear(@Body() datos: CrearContenidoDto) {
    return this.contenidosService.crear(datos);
  }

  @Patch(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  actualizar(@Param('id') id: string, @Body() datos: ActualizarContenidoDto) {
    return this.contenidosService.actualizar(id, datos);
  }

  @Delete(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  eliminar(@Param('id') id: string) {
    return this.contenidosService.eliminar(id);
  }
}
