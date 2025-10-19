import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { dataSourceOptions } from 'db/data-source';
import { ChargeModule } from './charge/charge.module';
import { MONGODB_URL } from './utils/constants/app';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({ useFactory: () => dataSourceOptions }),
    MongooseModule.forRoot(MONGODB_URL),
    ChargeModule,
  ],
})
export class AppModule {}
