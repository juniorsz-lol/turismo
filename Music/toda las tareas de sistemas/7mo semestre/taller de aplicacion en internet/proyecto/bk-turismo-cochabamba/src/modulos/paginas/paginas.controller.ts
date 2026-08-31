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
import { PaginasService } from './paginas.service';
import { CrearPaginaDto } from './dto/crear-pagina.dto';
import { ActualizarPaginaDto } from './dto/actualizar-pagina.dto';

@Controller('paginas')
export class PaginasController {
  constructor(private readonly paginasService: PaginasService) {}

  @Get('publicas')
  listarPublicas() {
    return this.paginasService.listarPublicas();
  }

  @Get('publicas/:slug')
  obtenerPublica(@Param('slug') slug: string) {
    return this.paginasService.obtenerPorSlug(slug);
  }

  @Get()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  listar(@Query() consulta: any) {
    return this.paginasService.listar(consulta);
  }

  @Get(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  obtener(@Param('id') id: string) {
    return this.paginasService.obtenerPorId(id);
  }

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  crear(@Body() datos: CrearPaginaDto) {
    return this.paginasService.crear(datos);
  }

  @Patch(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  actualizar(@Param('id') id: string, @Body() datos: ActualizarPaginaDto) {
    return this.paginasService.actualizar(id, datos);
  }

  @Delete(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  eliminar(@Param('id') id: string) {
    return this.paginasService.eliminar(id);
  }
}
