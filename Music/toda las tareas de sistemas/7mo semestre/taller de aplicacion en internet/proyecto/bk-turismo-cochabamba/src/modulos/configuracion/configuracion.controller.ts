import { Body, Controller, Get, Put, UseGuards } from '@nestjs/common';
import { ConfiguracionService } from './configuracion.service';
import { UpdateConfiguracionDto } from './dto/update-configuracion.dto';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolNombre } from '../../common/enums/index';
import { AuthGuard } from '../../common/guards/auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';

@Controller('configuracion')
export class ConfiguracionController {
  constructor(private readonly configuracionService: ConfiguracionService) {}

  @Get()
  getConfiguracion() {
    return this.configuracionService.getConfiguracion();
  }

  @Put()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles(RolNombre.ADMIN)
  updateConfiguracion(@Body() updateConfiguracionDto: UpdateConfiguracionDto) {
    return this.configuracionService.updateConfiguracion(updateConfiguracionDto);
  }
}
