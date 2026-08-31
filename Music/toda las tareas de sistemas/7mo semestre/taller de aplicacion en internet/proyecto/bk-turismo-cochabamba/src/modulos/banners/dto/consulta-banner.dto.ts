import { Type } from 'class-transformer';
import { IsBoolean, IsNumber, IsOptional } from 'class-validator';

export class ConsultaBannerDto {
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  pagina?: number;

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  limite?: number;

  @IsBoolean()
  @IsOptional()
  @Type(() => Boolean)
  activo?: boolean;
}
