import { Module } from '@nestjs/common';
import { MqttController } from './mqtt.controller';
import { MqttGateway } from './mqtt.gateway';

@Module({
  imports: [],
  controllers: [MqttController],
  providers: [MqttGateway],
})
export class AppModule {}
