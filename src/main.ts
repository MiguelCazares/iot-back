/**
 * main.ts — Punto de entrada de la aplicación NestJS.
 *
 * Responsabilidades:
 *  1. Crea la instancia principal de la app con AppModule.
 *  2. Adjunta un microservicio MQTT que se suscribe al broker configurado.
 *  3. Inicia todos los microservicios registrados.
 *  4. Levanta el servidor HTTP en el puerto 3000 para peticiones REST/WebSocket.
 */
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  // Crea la aplicación NestJS basada en Express (por defecto)
  const app = await NestFactory.create(AppModule);

  // Registra el microservicio MQTT.
  // Cambiar la URL comentada para apuntar a un broker local en la red IoT.
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.MQTT,
    options: {
      // url: 'mqtt://192.168.1.150:1883',  // broker local (desarrollo/producción LAN)
      url: 'mqtt://broker.hivemq.com:1883', // broker público HiveMQ (pruebas)
    },
  });

  // Inicia el microservicio MQTT antes de abrir el puerto HTTP
  await app.startAllMicroservices();

  // Escucha peticiones HTTP y conexiones WebSocket en el puerto 3000
  await app.listen(3000);
}

bootstrap();