import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { RabbitMQService } from 'config/rabbitmq';
import { ProcessPaymentUseCase } from '../use-cases/process-payment.use-case';

@Injectable()
export class PaymentWorker implements OnModuleInit {
  private readonly logger = new Logger(PaymentWorker.name);

  constructor(
    private readonly rabbitMQService: RabbitMQService,
    private readonly processPaymentUseCase: ProcessPaymentUseCase,
  ) {}

  async onModuleInit() {
    this.logger.log('Initializing Payment Worker...');
    await this.startConsuming();
  }

  private async startConsuming() {
    try {
      await this.rabbitMQService.consumeFromQueue(
        'pix_payments',
        async (message) => {
          this.logger.log(
            `Received message from pix_payments: ${JSON.stringify(message)}`,
          );

          try {
            await this.processPaymentUseCase.execute(message);
            this.logger.log(
              `Successfully processed payment for charge_id: ${message.charge_id}`,
            );
          } catch (error) {
            this.logger.error(
              `Failed to process payment for charge_id ${message.charge_id}:`,
              error.stack,
            );
          }
        },
      );

      this.logger.log(
        'Payment Worker is now consuming from pix_payments queue',
      );
    } catch (error) {
      this.logger.error('Error starting Payment Worker:', error.stack);
      throw error;
    }
  }
}
