import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MqttController } from './mqtt.controller';
import { MqttGateway } from './mqtt.gateway';
import { IotMessage } from './iot-message.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT) || 53312,
      username: process.env.DB_USER ?? 'postgres',
      password: process.env.DB_PASSWORD ?? 'secret',
      database: process.env.DB_NAME ?? 'iot_messages',
      entities: [IotMessage],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([IotMessage]),
  ],
  controllers: [MqttController],
  providers: [MqttGateway],
})
export class AppModule {}
