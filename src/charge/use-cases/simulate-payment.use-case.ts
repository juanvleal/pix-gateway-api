import { HttpException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Charge, ChargeStatus } from '../entities/charge.entity';
import { SimulatePaymentDto } from '../dto/simulate-payment.dto';
import { RabbitMQService } from 'config/rabbitmq';

@Injectable()
export class SimulatePaymentUseCase {
  constructor(
    @InjectRepository(Charge)
    private readonly chargeRepository: Repository<Charge>,
    private readonly rabbitMQService: RabbitMQService,
  ) {}

  async execute(simulatePaymentDto: SimulatePaymentDto): Promise<{
    message: string;
    charge_id: string;
  }> {
    const { charge_id } = simulatePaymentDto;

    const charge = await this.chargeRepository.findOne({
      where: { charge_id },
    });

    if (!charge) {
      throw new HttpException(`Charge with ID ${charge_id} not found`, 404);
    }

    if (charge.status === ChargeStatus.PAID) {
      throw new HttpException(
        `Charge with ID ${charge_id} is already paid`,
        409,
      );
    }

    await this.rabbitMQService.sendToQueue('pix_payments', {
      charge_id,
      timestamp: new Date().toISOString(),
    });

    return {
      message: 'Payment simulation sent to queue successfully',
      charge_id,
    };
  }
}
