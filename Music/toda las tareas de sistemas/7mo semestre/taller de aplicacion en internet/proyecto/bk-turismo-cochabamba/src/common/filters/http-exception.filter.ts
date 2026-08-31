import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    let mensaje: string | string[] = 'Error interno del servidor.';
    let error = 'Error';

    if (exception instanceof HttpException) {
      const body = exception.getResponse();

      if (typeof body === 'string') {
        mensaje = body;
      } else if (typeof body === 'object' && body !== null) {
        const obj = body as Record<string, unknown>;
        const msg = obj.message ?? obj.error;
        if (Array.isArray(msg)) {
          mensaje = msg;
        } else if (typeof msg === 'string') {
          mensaje = msg;
        }
        if (typeof obj.error === 'string') {
          error = obj.error;
        }
      }
    } else if (exception instanceof Error) {
      error = exception.name;
      if (status === HttpStatus.INTERNAL_SERVER_ERROR) {
        console.error(exception);
      }
    }

    response.status(status).json({
      statusCode: status,
      error,
      message: Array.isArray(mensaje)
        ? mensaje
        : [mensaje],
    });
  }
}
