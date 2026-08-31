import { Body, Controller, Get, Patch, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../../common/guards/auth.guard';
import { UsuarioActual } from '../../common/decorators/usuario-actual.decorator';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { ActualizarPerfilDto } from './dto/actualizar-perfil.dto';
import { CambiarContrasenaDto } from './dto/cambiar-contrasena.dto';
import { SolicitarRecuperacionDto } from './dto/solicitar-recuperacion.dto';
import { RestablecerContrasenaDto } from './dto/restablecer-contrasena.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  iniciarSesion(@Body() datos: LoginDto) {
    return this.authService.iniciarSesion(datos);
  }

  @Get('perfil')
  @UseGuards(AuthGuard)
  obtenerPerfil(@UsuarioActual() usuario: any) {
    return this.authService.obtenerPerfil(usuario?.id ?? '');
  }

  @Patch('perfil')
  @UseGuards(AuthGuard)
  actualizarPerfil(@UsuarioActual() usuario: any, @Body() datos: ActualizarPerfilDto) {
    return this.authService.actualizarPerfil(usuario?.id ?? '', datos);
  }

  @Patch('cambiar-contrasena')
  @UseGuards(AuthGuard)
  cambiarContrasena(@UsuarioActual() usuario: any, @Body() datos: CambiarContrasenaDto) {
    return this.authService.cambiarContrasena(usuario?.id ?? '', datos);
  }

  @Post('solicitar-recuperacion')
  solicitarRecuperacion(@Body() datos: SolicitarRecuperacionDto) {
    return this.authService.solicitarRecuperacion(datos);
  }

  @Post('restablecer-contrasena')
  restablecerContrasena(@Body() datos: RestablecerContrasenaDto) {
    return this.authService.restablecerContrasena(datos);
  }
}
