import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  async enviarCorreo(opciones: {
    to: string;
    subject: string;
    html: string;
  }): Promise<void> {
    this.logger.log(
      `[SIMULADO] Email enviado a ${opciones.to} - Asunto: ${opciones.subject}`,
    );
    // Integración real con Nodemailer cuando se configuren credenciales SMTP.
  }
}
