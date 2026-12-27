import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';

export function ApiGetDashboardOverview() {
  return applyDecorators(
    ApiOperation({ summary: 'Get aggregated society dashboard overview' }),
    ApiQuery({
      name: 'days',
      required: false,
      description: 'Number of days for gate activity timeline (1-90)',
      example: 90,
    }),
    ApiResponse({
      status: 200,
      description: 'Dashboard overview retrieved successfully.',
    }),
  );
}
