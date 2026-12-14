import { Type } from 'class-transformer';
import { IsDateString, IsInt, IsNumber, IsOptional, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';

export class CreateTripItemDto {
  @Type(() => Number) @IsInt() @Min(1) placeId!: number;
  @IsDateString() visitDate!: string;
  @Type(() => Number) @IsInt() @Min(1) visitOrder!: number;
  @Type(() => Number) @IsNumber({ allowNaN: false, allowInfinity: false }) @Min(0) @Max(99999999) estimatedCost!: number;
  @IsOptional() @IsString() @MinLength(1) @MaxLength(500) notes?: string;
}
