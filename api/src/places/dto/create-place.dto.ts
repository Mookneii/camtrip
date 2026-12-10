import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsString, IsUrl, Max, MaxLength, Min, MinLength } from 'class-validator';

export class CreatePlaceDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  categoryId!: number;

  @IsString() @MinLength(2) @MaxLength(100)
  name!: string;

  @IsString() @MinLength(2) @MaxLength(80)
  province!: string;

  @IsString() @MinLength(1) @MaxLength(2000)
  description!: string;

  @Type(() => Number)
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(0)
  estimatedCost!: number;

  @IsString() @MaxLength(2048) @IsUrl({ protocols: ['http', 'https'], require_protocol: true })
  imageUrl!: string;
}
