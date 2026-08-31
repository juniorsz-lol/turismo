import { IsOptional, IsString } from 'class-validator';

export class AgregarImagenDto {
  @IsString()
  url: string;

  @IsString()
  @IsOptional()
  alt?: string;

  @IsOptional()
  orden?: number;
}
