import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsOptional, IsString, IsUrl, MaxLength, Min, MinLength } from 'class-validator';
import { CreatePlaceDto } from './create-place.dto';

export class UpdatePlaceDto {
  @IsOptional() @Type(() => Number) @IsInt() @Min(1)
  categoryId?: number;

  @IsOptional() @IsString() @MinLength(2) @MaxLength(100)
  name?: string;

  @IsOptional() @IsString() @MinLength(2) @MaxLength(80)
  province?: string;

  @IsOptional() @IsString() @MinLength(1) @MaxLength(2000)
  description?: string;

  @IsOptional() @Type(() => Number) @IsNumber({ allowNaN: false, allowInfinity: false }) @Min(0)
  estimatedCost?: number;

  @IsOptional() @IsString() @MaxLength(2048) @IsUrl({ protocols: ['http', 'https'], require_protocol: true })
  imageUrl?: string;
}
