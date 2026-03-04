import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.MQTT,
    options: {
      // url: 'mqtt://192.168.1.150:1883',
      url: 'mqtt://broker.hivemq.com:1883',
    },
  });
  await app.startAllMicroservices();
  await app.listen(3000);
}

bootstrap();