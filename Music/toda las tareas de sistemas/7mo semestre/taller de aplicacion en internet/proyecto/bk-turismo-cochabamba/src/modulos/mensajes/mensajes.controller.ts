import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolNombre } from '../../common/enums/index';
import { AuthGuard } from '../../common/guards/auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { UsuarioActual } from '../../common/decorators/usuario-actual.decorator';
import { MensajesService } from './mensajes.service';
import { CrearMensajeDto } from './dto/crear-mensaje.dto';
import { ResponderMensajeDto } from './dto/responder-mensaje.dto';

@Controller('mensajes')
export class MensajesController {
  constructor(private readonly mensajesService: MensajesService) {}

  @Post()
  crear(@Body() datos: CrearMensajeDto, @Req() req: Request) {
    const ip = req.ip ? String(req.ip).replace('::ffff:', '') : undefined;
    return this.mensajesService.crearMensaje(datos, ip);
  }

  @Get()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN, RolNombre.EDITOR)
  listar(@Query() consulta: any) {
    return this.mensajesService.listar(consulta);
  }

  @Get('estadisticas')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN, RolNombre.EDITOR)
  estadisticas() {
    return this.mensajesService.estadisticas();
  }

  @Get(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN, RolNombre.EDITOR)
  obtener(@Param('id') id: string) {
    return this.mensajesService.obtener(id);
  }

  @Patch(':id/leido')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN, RolNombre.EDITOR)
  marcarLeido(@Param('id') id: string) {
    return this.mensajesService.marcarLeido(id);
  }

  @Post(':id/respuestas')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN, RolNombre.EDITOR)
  responder(
    @Param('id') id: string,
    @Body() datos: ResponderMensajeDto,
    @UsuarioActual() usuario: any,
  ) {
    return this.mensajesService.responder(id, datos, usuario?.id ?? '');
  }

  @Delete(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  eliminar(@Param('id') id: string) {
    return this.mensajesService.eliminar(id);
  }
}
