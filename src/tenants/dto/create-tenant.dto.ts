import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateTenantDTO {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  domain?: string;
}
