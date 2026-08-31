import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { randomUUID } from 'crypto';
import {
  hashearContrasena,
  verificarContrasena,
} from '../../common/utils/seguridad.util';
import { Usuario } from '../../models/usuario.schema';
import { EmailService } from '../../common/email/email.service';
import { LoginDto } from './dto/login.dto';
import { ActualizarPerfilDto } from './dto/actualizar-perfil.dto';
import { CambiarContrasenaDto } from './dto/cambiar-contrasena.dto';
import { SolicitarRecuperacionDto } from './dto/solicitar-recuperacion.dto';
import { RestablecerContrasenaDto } from './dto/restablecer-contrasena.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(Usuario.name) private readonly usuarioModel: Model<Usuario>,
    private readonly jwtService: JwtService,
    private readonly emailService: EmailService,
  ) {}

  async iniciarSesion(datos: LoginDto) {
    const email = datos.email.toLowerCase();

    const usuario = await this.usuarioModel.findOne({ email }).exec();

    if (!usuario || !usuario.activo || usuario.deletedAt) {
      throw new UnauthorizedException('Credenciales inválidas.');
    }

    const esValida = verificarContrasena(datos.contrasena, usuario.contrasena);
    if (!esValida) {
      throw new UnauthorizedException('Credenciales inválidas.');
    }

    await this.usuarioModel.updateOne(
      { _id: usuario._id },
      { ultimoAcceso: new Date() },
    );

    const token = this.jwtService.sign({
      sub: usuario._id.toString(),
      email: usuario.email,
      nombre: usuario.nombre,
      rol: usuario.rol,
    });

    return {
      token,
      usuario: this.limpiarUsuario(usuario),
    };
  }

  async obtenerPerfil(usuarioId: string) {
    const usuario = await this.usuarioModel
      .findById(new Types.ObjectId(usuarioId))
      .exec();

    if (!usuario) {
      throw new NotFoundException('El usuario no existe.');
    }

    return this.limpiarUsuario(usuario);
  }

  async actualizarPerfil(usuarioId: string, datos: ActualizarPerfilDto) {
    const usuarioExistente = await this.usuarioModel
      .findById(new Types.ObjectId(usuarioId))
      .exec();

    if (!usuarioExistente) {
      throw new NotFoundException('El usuario no existe.');
    }

    const email = datos.email?.toLowerCase();

    const actualizado = await this.usuarioModel.findByIdAndUpdate(
      usuarioExistente._id,
      {
        nombre: datos.nombre ?? usuarioExistente.nombre,
        apellido: datos.apellido ?? usuarioExistente.apellido,
        telefono: datos.telefono ?? usuarioExistente.telefono,
        ...(email ? { email } : {}),
      },
      { new: true },
    );

    return this.limpiarUsuario(actualizado);
  }

  async cambiarContrasena(usuarioId: string, datos: CambiarContrasenaDto) {
    const usuario = await this.usuarioModel
      .findById(new Types.ObjectId(usuarioId))
      .exec();

    if (!usuario) {
      throw new NotFoundException('El usuario no existe.');
    }

    const esValida = verificarContrasena(
      datos.contrasenaActual,
      usuario.contrasena,
    );

    if (!esValida) {
      throw new BadRequestException('La contraseña actual es incorrecta.');
    }

    await this.usuarioModel.updateOne(
      { _id: usuario._id },
      { contrasena: hashearContrasena(datos.nuevaContrasena) },
    );

    return { message: 'Contraseña actualizada correctamente.' };
  }

  async solicitarRecuperacion(datos: SolicitarRecuperacionDto) {
    const email = datos.email.toLowerCase();
    const usuario = await this.usuarioModel.findOne({ email }).exec();

    if (!usuario) {
      return {
        message:
          'Si el correo existe, recibirás instrucciones para restablecer tu contraseña.',
      };
    }

    const token = randomUUID();
    const expiry = new Date(Date.now() + 60 * 60 * 1000);

    await this.usuarioModel.updateOne(
      { _id: usuario._id },
      { resetToken: token, resetTokenExpiry: expiry },
    );

    await this.emailService.enviarCorreo({
      to: email,
      subject: 'Recuperación de contraseña - Turismo de Cochabamba',
      html: `<p>Haz clic en el enlace para restablecer tu contraseña:</p>
             <a href="/auth/restablecer?token=${token}">Restablecer</a>`,
    });

    return {
      message:
        'Si el correo existe, recibirás instrucciones para restablecer tu contraseña.',
    };
  }

  async restablecerContrasena(datos: RestablecerContrasenaDto) {
    const usuario = await this.usuarioModel
      .findOne({
        resetToken: datos.token,
        resetTokenExpiry: { $gt: new Date() },
      })
      .exec();

    if (!usuario) {
      throw new BadRequestException(
        'El token de recuperación es inválido o ha expirado.',
      );
    }

    await this.usuarioModel.updateOne(
      { _id: usuario._id },
      {
        contrasena: hashearContrasena(datos.nuevaContrasena),
        resetToken: null,
        resetTokenExpiry: null,
      },
    );

    return { message: 'Contraseña restablecida correctamente.' };
  }

  private limpiarUsuario(usuario: any) {
    const { contrasena, resetToken, resetTokenExpiry, ...resto } =
      usuario.toObject ? usuario.toObject() : usuario;
    return { ...resto, id: usuario._id.toString() };
  }
}
