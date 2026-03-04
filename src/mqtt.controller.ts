/**
 * mqtt.controller.ts — Controlador del microservicio MQTT.
 *
 * Escucha el topic 'ENVIAR' del broker MQTT. Cuando llega un mensaje:
 *  1. Extrae el topic real del contexto MQTT.
 *  2. Guarda el mensaje (topic + payload) en la tabla `iot_messages` de PostgreSQL.
 *  3. Emite el mensaje en tiempo real a todos los clientes WebSocket conectados.
 *
 * Flujo: Dispositivo IoT → Broker MQTT → MqttController → PostgreSQL + WebSocket
 */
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
    // Gateway WebSocket para retransmitir el mensaje a los clientes frontend
    private readonly gateway: MqttGateway,

    // Repositorio TypeORM para persistir los mensajes en PostgreSQL
    @InjectRepository(IotMessage)
    private readonly iotMessageRepo: Repository<IotMessage>,
  ) {}

  /**
   * Handler que se activa cuando llega un mensaje al topic 'ENVIAR'.
   *
   * @param data    - Payload del mensaje enviado por el dispositivo IoT
   * @param context - Contexto MQTT con metadatos del mensaje (topic, packet, etc.)
   */
  @MessagePattern('ENVIAR')
  async recibirMensaje(@Payload() data: any, @Ctx() context: MqttContext) {
    // Obtiene el nombre del topic desde el contexto del microservicio MQTT
    const topic = context.getTopic();

    // Persiste el mensaje en la base de datos para histórico y análisis posterior
    await this.iotMessageRepo.save({ topic, data });
    console.log(`Mensaje recibido en el topic ${topic}:`, data);

    // Reenvía el mensaje en tiempo real a todos los clientes WebSocket conectados
    this.gateway.emitir(topic, data);
  }
}
