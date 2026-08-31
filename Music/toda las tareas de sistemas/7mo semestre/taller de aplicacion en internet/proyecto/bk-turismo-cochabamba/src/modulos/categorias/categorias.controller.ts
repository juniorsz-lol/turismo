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
import { CategoriasService } from './categorias.service';
import { CrearCategoriaDto } from './dto/crear-categoria.dto';
import { ActualizarCategoriaDto } from './dto/actualizar-categoria.dto';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolNombre } from '../../common/enums/index';
import { AuthGuard } from '../../common/guards/auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';

@Controller('categorias')
export class CategoriasController {
  constructor(private readonly categoriasService: CategoriasService) {}

  @Get('publicas')
  listarPublicas() {
    return this.categoriasService.listarPublicas();
  }

  @Get()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  listar(@Query() consulta: any) {
    return this.categoriasService.listar(consulta);
  }

  @Get(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  obtener(@Param('id') id: string) {
    return this.categoriasService.obtenerPorId(id);
  }

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  crear(@Body() datos: CrearCategoriaDto) {
    return this.categoriasService.crear(datos);
  }

  @Patch(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  actualizar(@Param('id') id: string, @Body() datos: ActualizarCategoriaDto) {
    return this.categoriasService.actualizar(id, datos);
  }

  @Delete(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  eliminar(@Param('id') id: string) {
    return this.categoriasService.eliminar(id);
  }
}
