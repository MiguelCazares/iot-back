// mqtt.controller.ts
import { Controller } from '@nestjs/common';
import { Ctx, MessagePattern, Payload } from '@nestjs/microservices';
import { MqttContext } from '@nestjs/microservices';
import { MqttGateway } from './mqtt.gateway';

@Controller()
export class MqttController {
  constructor(private readonly gateway: MqttGateway) {}

  @MessagePattern('ENVIAR')
  recibirMensaje(@Payload() data: any, @Ctx() context: MqttContext) {
    const topic = context.getTopic();
    console.log(`[MQTT] topic: ${topic}`, data); // 👈 temporal
    this.gateway.emitir(topic, data); // reenvía al frontend
  }
}
