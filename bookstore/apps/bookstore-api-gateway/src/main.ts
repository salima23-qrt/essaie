import { NestFactory } from '@nestjs/core';
import { BookstoreApiGatewayModule } from './bookstore-api-gateway.module';

async function bootstrap() {
  const app = await NestFactory.create(BookstoreApiGatewayModule);
  app.enableCors({
    origin: [
      'http://localhost:4200',    // Développement Angular
      'http://localhost',          // Production via Nginx
      'http://localhost:80',       // Variante explicite
      'http://bookfront-ui',       // Docker network
    ],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
