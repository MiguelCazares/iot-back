/**
 * iot-message.entity.ts — Entidad TypeORM para la tabla `iot_messages`.
 *
 * Cada fila representa un mensaje recibido desde el broker MQTT.
 * La columna `data` usa el tipo JSONB de PostgreSQL para almacenar payloads
 * flexibles sin esquema fijo, lo que permite sensores con distintos campos.
 */
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('iot_messages') // Nombre explícito de la tabla en la base de datos
export class IotMessage {
  /** Identificador autoincremental único del mensaje */
  @PrimaryGeneratedColumn()
  id: number;

  /** Topic MQTT del que proviene el mensaje (ej: "ENVIAR", "sensores/temperatura") */
  @Column()
  topic: string;

  /**
   * Payload del mensaje en formato JSONB.
   * Permite almacenar cualquier estructura JSON enviada por el dispositivo IoT.
   */
  @Column('jsonb')
  data: Record<string, unknown>;

  /** Fecha y hora en que el mensaje fue recibido y persistido (generada automáticamente) */
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
