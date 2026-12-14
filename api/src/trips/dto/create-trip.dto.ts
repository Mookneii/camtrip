import { Type } from 'class-transformer';
import { IsDateString, IsNumber, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';

export class CreateTripDto {
  @IsString() @MinLength(2) @MaxLength(100) title!: string;
  @IsDateString() startDate!: string;
  @IsDateString() endDate!: string;
  @Type(() => Number) @IsNumber({ allowNaN: false, allowInfinity: false }) @Min(0.01) @Max(99999999) budget!: number;
}
