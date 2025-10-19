import { POSTGRES_URL, DATABASE_SCHEMA } from 'src/utils/constants/app';
import { DataSource, DataSourceOptions } from 'typeorm';

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  url: POSTGRES_URL,
  schema: DATABASE_SCHEMA,
  entities: ['dist/**/*.entity.js'],
  migrations: ['dist/db/migrations/**/*.js'],
  logging: true,
  synchronize: true,
};

const dataSource = new DataSource(dataSourceOptions);
export default dataSource;
