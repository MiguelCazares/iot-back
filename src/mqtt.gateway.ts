/**
 * mqtt.gateway.ts — Gateway WebSocket basado en Socket.IO.
 *
 * Permite la comunicación en tiempo real entre el backend y los clientes frontend.
 * CORS configurado con `origin: '*'` para aceptar conexiones desde cualquier origen
 * (ajustar en producción para restringir dominios permitidos).
 *
 * Uso típico: el frontend se suscribe al evento 'mqtt-mensaje' para recibir
 * los datos de los sensores IoT en tiempo real sin necesidad de polling.
 */
import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

// Declara el gateway WebSocket; el decorador registra automáticamente el servidor Socket.IO
@WebSocketGateway({ cors: { origin: '*' } }) // ⚠️ Restringir `origin` en producción
export class MqttGateway {
  /** Instancia del servidor Socket.IO inyectada por NestJS */
  @WebSocketServer()
  server: Server;

  /**
   * Emite el evento 'mqtt-mensaje' a todos los clientes WebSocket conectados.
   * Es llamado por MqttController cada vez que llega un mensaje del broker.
   *
   * @param topic - Topic MQTT de origen del mensaje
   * @param data  - Payload del mensaje enviado por el dispositivo IoT
   */
  emitir(topic: string, data: Record<string, unknown>) {
    this.server.emit('mqtt-mensaje', { topic, data });
  }
}
