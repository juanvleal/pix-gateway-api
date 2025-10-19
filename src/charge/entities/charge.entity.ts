import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

export enum ChargeStatus {
  PENDING = 'pending',
  PAID = 'paid',
}

@Entity()
export class Charge {
  @ApiProperty({
    description: 'ID único da cobrança',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @PrimaryGeneratedColumn('uuid')
  charge_id: string;

  @ApiProperty({
    description: 'Nome do pagador',
    example: 'João da Silva',
  })
  @Column()
  payer_name: string;

  @ApiProperty({
    description: 'Documento do pagador (CPF ou CNPJ)',
    example: '12345678901',
  })
  @Column()
  payer_document: string;

  @ApiProperty({
    description: 'Valor da cobrança em reais',
    example: 100.5,
  })
  @Column({
    type: 'decimal',
    precision: 15,
    scale: 2,
  })
  amount: number;

  @ApiProperty({
    description: 'Descrição da cobrança',
    example: 'Pagamento de produto X',
  })
  @Column()
  description: string;

  @ApiProperty({
    description: 'Status da cobrança',
    enum: ChargeStatus,
    example: ChargeStatus.PENDING,
  })
  @Column({
    type: 'enum',
    enum: ChargeStatus,
    default: ChargeStatus.PENDING,
  })
  status: ChargeStatus;

  @ApiProperty({
    description: 'Data de criação da cobrança',
    example: '2025-10-19T10:30:00Z',
  })
  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  created_at: Date;

  @ApiProperty({
    description: 'Data da última atualização da cobrança',
    example: '2025-10-19T10:30:00Z',
  })
  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updated_at: Date;
}
