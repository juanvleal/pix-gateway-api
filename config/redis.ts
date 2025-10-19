import { Injectable } from '@nestjs/common';
import Redis from 'ioredis';
import { REDIS_HOST, REDIS_PORT } from 'src/utils/constants/app';

@Injectable()
export class RedisService extends Redis {
  constructor() {
    super({
      host: REDIS_HOST,
      port: REDIS_PORT,
    });

    super.on('error', (err) => {
      console.error('Redis connection error');
      console.error(err);
      process.exit(1);
    });

    super.on('connect', () => {
      console.log('Connected to Redis successfully');
    });
  }
}
