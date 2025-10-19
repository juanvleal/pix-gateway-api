import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { Charge } from './entities/charge.entity';
import { ChargeController } from './charge.controller';
import { PaymentLogController } from './payment-log.controller';
import { CreateChargeUseCase } from './use-cases/create-charge.use-case';
import { FindOneChargeUseCase } from './use-cases/findOne-charge.use-case';
import { SimulatePaymentUseCase } from './use-cases/simulate-payment.use-case';
import { ProcessPaymentUseCase } from './use-cases/process-payment.use-case';
import { GetPaymentLogsUseCase } from './use-cases/get-payment-logs.use-case';
import { PaymentLog, PaymentLogSchema } from './schemas/payment-log.schema';
import { PaymentWorker } from './workers/payment.worker';
import { RedisService } from 'config/redis';
import { RabbitMQService } from 'config/rabbitmq';

@Module({
  imports: [
    TypeOrmModule.forFeature([Charge]),
    MongooseModule.forFeature([
      { name: PaymentLog.name, schema: PaymentLogSchema },
    ]),
  ],
  controllers: [ChargeController, PaymentLogController],
  providers: [
    CreateChargeUseCase,
    FindOneChargeUseCase,
    SimulatePaymentUseCase,
    ProcessPaymentUseCase,
    GetPaymentLogsUseCase,
    RedisService,
    RabbitMQService,
    PaymentWorker,
  ],
})
export class ChargeModule {}
