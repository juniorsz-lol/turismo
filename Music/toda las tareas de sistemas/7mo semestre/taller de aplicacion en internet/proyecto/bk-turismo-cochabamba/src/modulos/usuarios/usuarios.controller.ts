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
import { UsuariosService } from './usuarios.service';
import { CrearUsuarioDto } from './dto/crear-usuario.dto';
import { ActualizarUsuarioDto } from './dto/actualizar-usuario.dto';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolNombre } from '../../common/enums/index';
import { AuthGuard } from '../../common/guards/auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  listar(@Query() consulta: any) {
    return this.usuariosService.listar(consulta);
  }

  @Get(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  obtener(@Param('id') id: string) {
    return this.usuariosService.obtenerPorId(id);
  }

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  crear(@Body() datos: CrearUsuarioDto) {
    return this.usuariosService.crear(datos);
  }

  @Patch(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  actualizar(@Param('id') id: string, @Body() datos: ActualizarUsuarioDto) {
    return this.usuariosService.actualizar(id, datos);
  }

  @Delete(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  eliminar(@Param('id') id: string) {
    return this.usuariosService.eliminar(id);
  }
}
