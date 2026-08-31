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
import { BannersService } from './banners.service';
import { CrearBannerDto } from './dto/crear-banner.dto';
import { ActualizarBannerDto } from './dto/actualizar-banner.dto';
import { ConsultaBannerDto } from './dto/consulta-banner.dto';

@Controller('banners')
export class BannersController {
  constructor(private readonly bannersService: BannersService) {}

  @Get('publicos')
  listarPublicos(@Query() consulta: ConsultaBannerDto) {
    return this.bannersService.listarPublicos(consulta);
  }

  @Get()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  listarAdmin(@Query() consulta: ConsultaBannerDto) {
    return this.bannersService.listarAdmin(consulta);
  }

  @Get(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  obtener(@Param('id') id: string) {
    return this.bannersService.obtenerPorId(id);
  }

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  crear(@Body() datos: CrearBannerDto) {
    return this.bannersService.crear(datos);
  }

  @Patch(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  actualizar(@Param('id') id: string, @Body() datos: ActualizarBannerDto) {
    return this.bannersService.actualizar(id, datos);
  }

  @Delete(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  eliminar(@Param('id') id: string) {
    return this.bannersService.eliminar(id);
  }
}
