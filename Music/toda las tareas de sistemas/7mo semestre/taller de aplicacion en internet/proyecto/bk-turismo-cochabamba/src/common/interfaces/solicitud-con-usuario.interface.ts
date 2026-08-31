import { Request } from 'express';
import { RolNombre } from '../enums/index';

export interface SolicitudConUsuario extends Request {
  usuario?: {
    id: string;
    email: string;
    nombre: string;
    rol: RolNombre;
  };
}
