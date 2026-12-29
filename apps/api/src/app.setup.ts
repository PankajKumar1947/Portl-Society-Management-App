import {
  type INestApplication,
  RequestMethod,
  VersioningType,
} from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

function getAllowedOrigins(): string[] {
  const defaults = [
    'http://localhost:3000',
    'http://localhost:3001',
    'https://portl-society.vercel.app',
    'https://portl-web-beryl.vercel.app',
  ];
  const extra = (process.env.CORS_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  return [...new Set([...defaults, ...extra])];
}

export function configureApp(app: INestApplication): void {
  app.setGlobalPrefix('api', {
    exclude: [
      { path: '', method: RequestMethod.GET },
      { path: 'docs', method: RequestMethod.GET },
      { path: 'health', method: RequestMethod.GET },
    ],
  });

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  app.enableCors({
    origin: getAllowedOrigins(),
  });

  const builder = new DocumentBuilder()
    .setTitle('Portl API')
    .setDescription(
      [
        'REST API for the **Portl Society Management Platform**.',
        '',
        '### Authentication',
        'Most endpoints require a JWT Bearer token obtained from `POST /api/v1/auth/login`.',
        'Click **Authorize** and paste your `accessToken` to test protected routes.',
        '',
        '### Roles & Multi-Tenancy',
        '- **ADMIN**: Society head / committee administrator (full society management).',
        '- **RESIDENTS**: Flat residents (visitor approvals, bookings, notices, helpdesk, socials).',
        '- **GUARD**: Gate security personnel (visitor check-in/out, QR verification, gate logs).',
      ].join('\n'),
    )
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Bearer',
        description: 'Enter accessToken',
        in: 'header',
      },
      'JWT-auth',
    );

  const withApiBase = (url: string) =>
    url.endsWith('/api/v1') ? url : `${url.replace(/\/+$/, '')}/api/v1`;

  if (process.env.API_SERVER) {
    builder.addServer(withApiBase(process.env.API_SERVER), 'Current environment');
  }
  if (!process.env.VERCEL) {
    builder.addServer(
      `http://localhost:${process.env.PORT ?? 3000}/api/v1`,
      'Local development',
    );
  }
  if (
    !process.env.API_SERVER ||
    withApiBase(process.env.API_SERVER) !== 'https://portl-api.vercel.app/api/v1'
  ) {
    builder.addServer('https://portl-api.vercel.app/api/v1', 'Production');
  }

  const documentFactory = () => {
    const document = SwaggerModule.createDocument(app, builder.build());
    const strippedPaths: typeof document.paths = {};

    for (const [path, pathItem] of Object.entries(document.paths)) {
      const normalizedPath = path.startsWith('/api/v1')
        ? path.slice('/api/v1'.length) || '/'
        : path;
      strippedPaths[normalizedPath] = pathItem;
    }

    document.paths = strippedPaths;
    return document;
  };

  SwaggerModule.setup('docs', app, documentFactory, {
    customSiteTitle: 'Portl API Docs',
    customCss:
      '.swagger-ui .scheme-container { background: transparent; box-shadow: none; }',
    customCssUrl:
      'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.18.2/swagger-ui.min.css',
    customJs: [
      'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.18.2/swagger-ui-bundle.js',
      'https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/5.18.2/swagger-ui-standalone-preset.js',
    ],
  });
}
