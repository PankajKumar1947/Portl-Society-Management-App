import type { IncomingMessage, ServerResponse } from 'node:http';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../dist/app.module';
import { configureApp } from '../dist/app.setup';

type RequestHandler = (req: IncomingMessage, res: ServerResponse) => void;

let cachedHandler: RequestHandler | null = null;

async function getHandler(): Promise<RequestHandler> {
  if (cachedHandler) {
    return cachedHandler;
  }

  const app = await NestFactory.create(AppModule);
  configureApp(app);
  await app.init();

  cachedHandler = app.getHttpAdapter().getInstance() as RequestHandler;
  return cachedHandler;
}

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse,
) {
  const requestHandler = await getHandler();
  requestHandler(req, res);
}
