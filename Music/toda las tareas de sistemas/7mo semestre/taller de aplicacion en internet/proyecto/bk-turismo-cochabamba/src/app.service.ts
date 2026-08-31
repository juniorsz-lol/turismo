import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'API Turismo de Cochabamba - Node.js + MongoDB';
  }
}
