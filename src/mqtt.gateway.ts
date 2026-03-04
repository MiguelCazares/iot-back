// mqtt.gateway.ts
import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({ cors: { origin: '*' } })
export class MqttGateway {
  @WebSocketServer()
  server: Server;

  emitir(topic: string, data: Record<string, unknown>) {
    this.server.emit('mqtt-mensaje', { topic, data });
  }
}
