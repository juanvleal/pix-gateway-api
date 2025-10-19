import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { HOST_PORT } from './utils/constants/app';
import { ValidationPipe, Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Habilitar validação global
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Configuração do Swagger
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Pix Gateway API')
    .setDescription(
      'API Gateway para processamento de cobranças PIX com integração assíncrona via RabbitMQ e armazenamento de logs no MongoDB',
    )
    .setVersion('1.0')
    .addTag('charges', 'Endpoints para gerenciamento de cobranças PIX')
    .addTag('payment-logs', 'Endpoints para consulta de logs de pagamento')
    .build();

  const documentFactory = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, documentFactory, {
    customSiteTitle: 'Pix Gateway API - Documentação',
    customfavIcon: 'https://nestjs.com/img/logo-small.svg',
    customJs: [
      'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.15.5/swagger-ui-bundle.min.js',
      'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.15.5/swagger-ui-standalone-preset.min.js',
    ],
    customCssUrl: [
      'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.15.5/swagger-ui.min.css',
      'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.15.5/swagger-ui-standalone-preset.min.css',
      'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.15.5/swagger-ui.css',
    ],
  });

  const port = HOST_PORT || 3000;
  await app.listen(port);
  const logger = new Logger('NestApplication');
  logger.log(`🚀 Aplicação rodando na porta ${port}`);
  logger.log(
    `📚 Documentação Swagger disponível em: http://localhost:${port}/docs`,
  );
}

bootstrap().catch((error) => {
  console.error('Erro ao inicializar a aplicação:', error);
});
