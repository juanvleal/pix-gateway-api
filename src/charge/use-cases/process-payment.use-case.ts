import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Charge, ChargeStatus } from '../entities/charge.entity';
import { PaymentLog } from '../schemas/payment-log.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

interface PaymentMessage {
  charge_id: string;
  timestamp: string;
}

@Injectable()
export class ProcessPaymentUseCase {
  private readonly logger = new Logger(ProcessPaymentUseCase.name);

  constructor(
    @InjectRepository(Charge)
    private readonly chargeRepository: Repository<Charge>,
    @InjectModel(PaymentLog.name)
    private readonly paymentLogModel: Model<PaymentLog>,
  ) {}

  async execute(message: PaymentMessage): Promise<void> {
    const { charge_id } = message;

    this.logger.log(`Processing payment for charge_id: ${charge_id}`);

    try {
      const charge = await this.chargeRepository.findOne({
        where: { charge_id },
      });

      if (!charge) {
        this.logger.warn(`Charge with ID ${charge_id} not found`);
        return;
      }

      const previousStatus = charge.status;

      if (previousStatus === ChargeStatus.PAID) {
        this.logger.warn(
          `Charge ${charge_id} is already paid. Skipping update.`,
        );
        return;
      }

      charge.status = ChargeStatus.PAID;
      await this.chargeRepository.save(charge);

      this.logger.log(
        `Charge ${charge_id} updated from ${previousStatus} to ${ChargeStatus.PAID}`,
      );

      const paymentLog = new this.paymentLogModel({
        charge_id,
        received_at: new Date(),
        previous_status: previousStatus,
        new_status: ChargeStatus.PAID,
      });

      await paymentLog.save();

      this.logger.log(
        `Payment log saved to MongoDB for charge_id: ${charge_id}`,
      );
    } catch (error) {
      this.logger.error(
        `Error processing payment for charge_id ${charge_id}:`,
        error.stack,
      );
      throw error;
    }
  }
}
