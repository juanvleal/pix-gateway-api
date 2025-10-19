import { Injectable } from '@nestjs/common';
import { PaymentLog } from '../schemas/payment-log.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class GetPaymentLogsUseCase {
  constructor(
    @InjectModel(PaymentLog.name)
    private readonly paymentLogModel: Model<PaymentLog>,
  ) {}

  async execute(chargeId: string): Promise<PaymentLog[]> {
    return this.paymentLogModel
      .find({ charge_id: chargeId })
      .sort({ received_at: -1 })
      .exec();
  }
}
