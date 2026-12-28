import { Module } from '@nestjs/common';
import { AmenityBookingModule } from '../amenity-booking/amenity-booking.module';
import { AmenityModule } from '../amenity/amenity.module';
import { AuthModule } from '../auth/auth.module';
import { ComplaintModule } from '../complaint/complaint.module';
import { GuardModule } from '../guard/guard.module';
import { HelpdeskTicketModule } from '../helpdesk-ticket/helpdesk-ticket.module';
import { NoticeModule } from '../notice/notice.module';
import { PollModule } from '../poll/poll.module';
import { ResidentModule } from '../resident/resident.module';
import { TokenModule } from '../shared/token/token.module';
import { VisitorModule } from '../visitor/visitor.module';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';

@Module({
  imports: [
    AuthModule,
    TokenModule,
    ResidentModule,
    GuardModule,
    VisitorModule,
    HelpdeskTicketModule,
    ComplaintModule,
    AmenityModule,
    AmenityBookingModule,
    NoticeModule,
    PollModule,
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
