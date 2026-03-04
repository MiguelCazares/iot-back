/**
 * app.module.ts — Módulo raíz de la aplicación NestJS.
 *
 * Configura e integra todos los subsistemas:
 *  - Base de datos: conexión a PostgreSQL vía TypeORM con credenciales desde variables de entorno.
 *  - Entidades: registra IotMessage para que TypeORM gestione la tabla automáticamente.
 *  - Controlador: MqttController maneja los mensajes entrantes del broker MQTT.
 *  - Proveedor: MqttGateway expone el servidor WebSocket para emitir eventos en tiempo real.
 */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MqttController } from './mqtt.controller';
import { MqttGateway } from './mqtt.gateway';
import { IotMessage } from './iot-message.entity';

@Module({
  imports: [
    // Configuración global de TypeORM para la conexión a PostgreSQL.
    // Los valores se leen de variables de entorno; si no existen, se usan los defaults de desarrollo.
    // `synchronize: true` crea/actualiza las tablas automáticamente según las entidades (solo dev).
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST ?? 'localhost',
      port: Number(process.env.DB_PORT) || 53312,
      username: process.env.DB_USER ?? 'postgres',
      password: process.env.DB_PASSWORD ?? 'secret',
      database: process.env.DB_NAME ?? 'iot_messages',
      entities: [IotMessage],
      synchronize: true, // ⚠️ Deshabilitar en producción para evitar migraciones automáticas
    }),

    // Registra el repositorio de IotMessage para inyección de dependencias en este módulo
    TypeOrmModule.forFeature([IotMessage]),
  ],

  // Controlador que escucha mensajes del broker MQTT
  controllers: [MqttController],

  // Gateway que gestiona las conexiones WebSocket con los clientes frontend
  providers: [MqttGateway],
})
export class AppModule {}
