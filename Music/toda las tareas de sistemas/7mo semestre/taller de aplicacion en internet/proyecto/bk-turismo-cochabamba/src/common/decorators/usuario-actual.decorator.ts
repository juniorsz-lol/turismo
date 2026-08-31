import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { SolicitudConUsuario } from '../interfaces/solicitud-con-usuario.interface';

export const UsuarioActual = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): SolicitudConUsuario['usuario'] => {
    const request = ctx.switchToHttp().getRequest<SolicitudConUsuario>();
    return request.usuario;
  },
);
