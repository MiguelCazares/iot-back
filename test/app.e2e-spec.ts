/**
 * app.e2e-spec.ts — Pruebas de integración (end-to-end) de la aplicación.
 *
 * Levanta la aplicación completa con AppModule y realiza peticiones HTTP reales
 * usando supertest para verificar el comportamiento de los endpoints.
 *
 * Ejecutar con: pnpm test:e2e
 */
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  // Antes de cada prueba, compila el módulo completo y levanta la app
  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  // Verifica que el endpoint raíz responde con 200 y el mensaje esperado
  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });
});
