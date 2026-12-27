import { createZodDto } from 'nestjs-zod';
import { dashboardQuerySchema } from '@repo/schema';

export class DashboardQueryDto extends createZodDto(dashboardQuerySchema) {
  days!: number;
}
