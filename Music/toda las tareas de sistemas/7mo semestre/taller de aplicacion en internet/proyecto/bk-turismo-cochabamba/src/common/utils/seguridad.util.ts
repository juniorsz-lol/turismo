import { randomBytes, scryptSync, timingSafeEqual } from 'crypto';

export function hashearContrasena(contrasena: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(contrasena, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verificarContrasena(
  contrasena: string,
  hashAlmacenado: string,
): boolean {
  const [salt, hash] = hashAlmacenado.split(':');
  if (!salt || !hash) {
    return false;
  }

  const hashCalculado = scryptSync(contrasena, salt, 64);
  const hashEsperado = Buffer.from(hash, 'hex');

  if (hashEsperado.length !== hashCalculado.length) {
    return false;
  }

  return timingSafeEqual(hashEsperado, hashCalculado);
}

export interface TokenPayload {
  sub: string;
  email: string;
  nombre: string;
  rol: string;
}
