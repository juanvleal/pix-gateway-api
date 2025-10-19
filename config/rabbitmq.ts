import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import * as amqp from 'amqp-connection-manager';
import { ChannelWrapper } from 'amqp-connection-manager';
import { RABBITMQ_URL } from 'src/utils/constants/app';

@Injectable()
export class RabbitMQService implements OnModuleInit {
  private channelWrapper: ChannelWrapper;
  private readonly logger = new Logger(RabbitMQService.name);

  async onModuleInit() {
    const connection = amqp.connect([RABBITMQ_URL]);

    this.channelWrapper = connection.createChannel({
      json: true,
      setup: async (channel) => {
        await channel.assertQueue('pix_payments', { durable: true });
      },
    });

    connection.on('connect', () => {
      this.logger.log('Connected to RabbitMQ successfully');
    });

    connection.on('disconnect', (err) => {
      this.logger.error('RabbitMQ disconnected:', err);
    });
  }

  async sendToQueue(queue: string, message: any): Promise<void> {
    try {
      await this.channelWrapper.sendToQueue(queue, message);
      this.logger.log(
        `Message sent to queue ${queue}: ${JSON.stringify(message)}`,
      );
    } catch (error) {
      this.logger.error(`Error sending message to queue ${queue}:`, error);
      throw error;
    }
  }

  async consumeFromQueue(
    queue: string,
    callback: (message) => Promise<void>,
  ): Promise<void> {
    try {
      await this.channelWrapper.addSetup(async (channel) => {
        await channel.assertQueue(queue, { durable: true });
        await channel.consume(
          queue,
          async (msg) => {
            if (msg) {
              try {
                const content = JSON.parse(msg.content.toString());
                await callback(content);
                channel.ack(msg);
              } catch (error) {
                this.logger.error(
                  `Error processing message from ${queue}:`,
                  error,
                );
                channel.nack(msg, false, false);
              }
            }
          },
          { noAck: false },
        );
      });

      this.logger.log(`Started consuming from queue ${queue}`);
    } catch (error) {
      this.logger.error(`Error consuming from queue ${queue}:`, error);
      throw error;
    }
  }
}
