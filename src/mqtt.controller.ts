// mqtt.controller.ts
import { Controller } from '@nestjs/common';
import { Ctx, MessagePattern, Payload } from '@nestjs/microservices';
import { MqttContext } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MqttGateway } from './mqtt.gateway';
import { IotMessage } from './iot-message.entity';

@Controller()
export class MqttController {
  constructor(
    private readonly gateway: MqttGateway,
    @InjectRepository(IotMessage)
    private readonly iotMessageRepo: Repository<IotMessage>,
  ) {}

  @MessagePattern('ENVIAR')
  async recibirMensaje(@Payload() data: any, @Ctx() context: MqttContext) {
    const topic = context.getTopic();

    await this.iotMessageRepo.save({ topic, data });
    console.log(`Mensaje recibido en el topic ${topic}:`, data);

    this.gateway.emitir(topic, data);
  }
}
