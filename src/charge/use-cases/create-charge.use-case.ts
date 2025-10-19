import { Injectable } from '@nestjs/common';
import { CreateChargeDto } from '../dto/create-charge.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Charge } from '../entities/charge.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CreateChargeUseCase {
  constructor(
    @InjectRepository(Charge)
    private readonly chargeRepository: Repository<Charge>,
  ) {}

  async execute(input: CreateChargeDto) {
    const charge = this.chargeRepository.create({
      payer_name: input.payer_name,
      payer_document: input.payer_document,
      amount: input.amount,
      description: input.description,
    });

    return await this.chargeRepository.save(charge);
  }
}
