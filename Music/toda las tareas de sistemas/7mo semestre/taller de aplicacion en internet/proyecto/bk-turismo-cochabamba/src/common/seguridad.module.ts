import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: process.env.AUTH_SECRET ?? 'cambia-este-secreto-en-produccion',
      signOptions: { expiresIn: '8h' },
    }),
  ],
  exports: [JwtModule],
})
export class SeguridadModule {}
