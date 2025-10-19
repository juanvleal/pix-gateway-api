import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateChargeDto {
  @ApiProperty({
    description: 'Nome do pagador',
    example: 'João da Silva',
  })
  @IsNotEmpty()
  @IsString()
  payer_name: string;

  @ApiProperty({
    description: 'Documento do pagador (CPF ou CNPJ)',
    example: '12345678901',
  })
  @IsNotEmpty()
  @IsString()
  payer_document: string;

  @ApiProperty({
    description: 'Valor da cobrança em reais',
    example: 100.5,
    minimum: 0.01,
  })
  @IsNotEmpty()
  @IsNumber()
  @Min(0.01)
  amount: number;

  @ApiProperty({
    description: 'Descrição da cobrança',
    example: 'Pagamento de produto X',
  })
  @IsNotEmpty()
  @IsString()
  description: string;
}
