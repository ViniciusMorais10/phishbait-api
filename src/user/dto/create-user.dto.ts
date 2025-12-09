import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateUserDTO {
  @IsString()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsString()
  @IsOptional()
  name?: string;

  @IsOptional()
  @IsEnum(['ADMIN', 'USER'], {
    message: 'Role must be ADMIN or USER',
  })
  role?: 'ADMIN' | 'USER';

  @IsString()
  @IsNotEmpty()
  tenantId: string;
}
