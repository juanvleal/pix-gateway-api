import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Charge } from '../entities/charge.entity';
import { RedisService } from 'config/redis';

@Injectable()
export class FindOneChargeUseCase {
  constructor(
    @InjectRepository(Charge)
    private readonly chargeRepository: Repository<Charge>,
    private readonly redisService: RedisService,
  ) {}

  async execute(charge_id: string) {
    const cachedCharge = await this.redisService.get(`charge:${charge_id}`);

    if (!cachedCharge) {
      const charge = await this.chargeRepository.findOne({
        where: { charge_id },
      });
      if (charge) {
        await this.redisService.set(
          `charge:${charge_id}`,
          JSON.stringify(charge),
          'EX',
          60,
        );
      }
      console.log('databaseCharge');
      return charge;
    }

    console.log('cachedCharge');
    return JSON.parse(cachedCharge);
  }
}
