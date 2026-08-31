import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { TokenPayload } from '../utils/seguridad.util';
import { SolicitudConUsuario } from '../interfaces/solicitud-con-usuario.interface';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<SolicitudConUsuario>();
    const authorization = request.headers.authorization;

    if (!authorization?.startsWith('Bearer ')) {
      throw new UnauthorizedException('No se encontró el token de acceso.');
    }

    const token = authorization.slice(7).trim();

    try {
      const payload = this.jwtService.verify<TokenPayload>(token);

      request.usuario = {
        id: payload.sub,
        email: payload.email,
        nombre: payload.nombre,
        rol: payload.rol as never,
      };

      return true;
    } catch {
      throw new UnauthorizedException('Token inválido o expirado.');
    }
  }
}
