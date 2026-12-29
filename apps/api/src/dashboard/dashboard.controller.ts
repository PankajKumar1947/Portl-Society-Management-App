import { Controller, Get, Query, UseGuards, UsePipes } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { UserRoles, type UserRole } from '@repo/schema';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { TenantGuard } from '../auth/guards/tenant.guard';
import { ZodValidationPipe } from '../zod-validation.pipe';
import { ApiGetDashboardOverview } from './dashboard.docs';
import { DashboardService } from './dashboard.service';
import { DashboardQueryDto } from './dto/dashboard-query.dto';

@ApiTags('dashboard')
@ApiBearerAuth("JWT-auth")
@Controller('dashboard')
@UseGuards(JwtGuard, RolesGuard, TenantGuard)
@UsePipes(new ZodValidationPipe())
export class DashboardController {
  constructor(private readonly service: DashboardService) {}

  @Get()
  @Roles(
    UserRoles.SUPER_ADMIN,
    UserRoles.ADMIN,
    UserRoles.GUARD,
    UserRoles.RESIDENTS,
  )
  @ApiGetDashboardOverview()
  async getOverview(
    @CurrentUser('societyId') societyId: string,
    @CurrentUser('role') role: UserRole,
    @CurrentUser('userId') userId: string,
    @Query() query: DashboardQueryDto,
  ) {
    const data = await this.service.getOverview(
      societyId,
      role,
      userId,
      query.days,
    );
    return {
      success: true,
      message: 'Dashboard overview retrieved successfully',
      data,
    };
  }
}
