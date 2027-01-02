import 'dotenv/config';
import mongoose from 'mongoose';
import * as bcrypt from 'bcrypt';
import {
  DEMO_ACCOUNT_EMAILS,
  DEMO_FLAT_ID,
  DEMO_SOCIETY_ID,
  DEMO_TOWER_ID,
} from '../auth/demo-accounts.constants';
import { User, UserEntity } from '../user/entities/user.entity';
import { Society, SocietyEntity } from '../society/entities/society.entity';
import { Tower, TowerEntity } from '../tower/entities/tower.entity';
import { Flat, FlatEntity } from '../flat/entities/flat.entity';
import { Guard, GuardEntity } from '../guard/entities/guard.entity';
import { Resident, ResidentEntity } from '../resident/entities/resident.entity';
import {
  FamilyMember,
  FamilyMemberEntity,
} from '../resident/entities/family-member.entity';
import { Vehicle, VehicleEntity } from '../resident/entities/vehicle.entity';
import { Notice, NoticeSchema } from '../notice/entities/notice.entity';
import { Poll, PollSchema } from '../poll/entities/poll.entity';
import { Amenity, AmenitySchema } from '../amenity/entities/amenity.entity';
import {
  AmenityBooking,
  AmenityBookingSchema,
} from '../amenity-booking/entities/amenity-booking.entity';
import {
  Complaint,
  ComplaintSchema,
} from '../complaint/entities/complaint.entity';
import {
  HelpdeskTicket,
  HelpdeskTicketSchema,
} from '../helpdesk-ticket/entities/helpdesk-ticket.entity';
import { Visitor, VisitorSchema } from '../visitor/entities/visitor.entity';
import {
  VisitorLog,
  VisitorLogSchema,
} from '../visitor/entities/visitor-log.entity';
import { Post, PostSchema } from '../socials/entities/post.entity';

const DEMO_PASSWORD = process.env.DEMO_ACCOUNT_PASSWORD || 'Demo@12345';
const DEMO_TOWER_B_ID = 'twr_demo_b';
const DEMO_FLAT_102_ID = 'flt_demo_102';
const DEMO_FLAT_201_ID = 'flt_demo_201';
const DEMO_FLAT_202_ID = 'flt_demo_202';

async function runDemoSeed(): Promise<void> {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error('MONGODB_URI environment variable is required');
  }

  await mongoose.connect(mongoUri);

  try {
    const UserModel =
      mongoose.models[User.name] || mongoose.model(User.name, UserEntity);
    const SocietyModel =
      mongoose.models[Society.name] ||
      mongoose.model(Society.name, SocietyEntity);
    const TowerModel =
      mongoose.models[Tower.name] || mongoose.model(Tower.name, TowerEntity);
    const FlatModel =
      mongoose.models[Flat.name] || mongoose.model(Flat.name, FlatEntity);
    const GuardModel =
      mongoose.models[Guard.name] || mongoose.model(Guard.name, GuardEntity);
    const ResidentModel =
      mongoose.models[Resident.name] ||
      mongoose.model(Resident.name, ResidentEntity);
    const FamilyMemberModel =
      mongoose.models[FamilyMember.name] ||
      mongoose.model(FamilyMember.name, FamilyMemberEntity);
    const VehicleModel =
      mongoose.models[Vehicle.name] ||
      mongoose.model(Vehicle.name, VehicleEntity);
    const NoticeModel =
      mongoose.models[Notice.name] || mongoose.model(Notice.name, NoticeSchema);
    const PollModel =
      mongoose.models[Poll.name] || mongoose.model(Poll.name, PollSchema);
    const AmenityModel =
      mongoose.models[Amenity.name] ||
      mongoose.model(Amenity.name, AmenitySchema);
    const AmenityBookingModel =
      mongoose.models[AmenityBooking.name] ||
      mongoose.model(AmenityBooking.name, AmenityBookingSchema);
    const ComplaintModel =
      mongoose.models[Complaint.name] ||
      mongoose.model(Complaint.name, ComplaintSchema);
    const HelpdeskTicketModel =
      mongoose.models[HelpdeskTicket.name] ||
      mongoose.model(HelpdeskTicket.name, HelpdeskTicketSchema);
    const VisitorModel =
      mongoose.models[Visitor.name] ||
      mongoose.model(Visitor.name, VisitorSchema);
    const VisitorLogModel =
      mongoose.models[VisitorLog.name] ||
      mongoose.model(VisitorLog.name, VisitorLogSchema);
    const PostModel =
      mongoose.models[Post.name] || mongoose.model(Post.name, PostSchema);

    const hashedPassword = await bcrypt.hash(DEMO_PASSWORD, 10);
    const now = new Date();
    const daysFromNow = (days: number) =>
      new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    const hoursFromNow = (hours: number) =>
      new Date(now.getTime() + hours * 60 * 60 * 1000);

    // 1. Users (3 primary demo accounts + 3 supporting members)
    const demoUsers = [
      {
        userId: 'usr_demo_admin',
        firstName: 'Aarav',
        lastName: 'Admin',
        email: DEMO_ACCOUNT_EMAILS.ADMIN,
        phoneNumber: '9000000001',
        role: 'ADMIN',
        emailVerified: true,
        societyId: DEMO_SOCIETY_ID,
      },
      {
        userId: 'usr_demo_guard',
        firstName: 'Vikram',
        lastName: 'Guard',
        email: DEMO_ACCOUNT_EMAILS.GUARD,
        phoneNumber: '9000000002',
        role: 'GUARD',
        emailVerified: true,
        societyId: DEMO_SOCIETY_ID,
      },
      {
        userId: 'usr_demo_guard_2',
        firstName: 'Suresh',
        lastName: 'Patel',
        email: 'guard2.demo@portl.app',
        phoneNumber: '9000000004',
        role: 'GUARD',
        emailVerified: true,
        societyId: DEMO_SOCIETY_ID,
      },
      {
        userId: 'usr_demo_resident',
        firstName: 'Meera',
        lastName: 'Resident',
        email: DEMO_ACCOUNT_EMAILS.RESIDENTS,
        phoneNumber: '9000000003',
        role: 'RESIDENTS',
        emailVerified: true,
        societyId: DEMO_SOCIETY_ID,
      },
      {
        userId: 'usr_demo_resident_2',
        firstName: 'Kabir',
        lastName: 'Sharma',
        email: 'resident2.demo@portl.app',
        phoneNumber: '9000000005',
        role: 'RESIDENTS',
        emailVerified: true,
        societyId: DEMO_SOCIETY_ID,
      },
      {
        userId: 'usr_demo_resident_3',
        firstName: 'Priya',
        lastName: 'Nair',
        email: 'resident3.demo@portl.app',
        phoneNumber: '9000000006',
        role: 'RESIDENTS',
        emailVerified: true,
        societyId: DEMO_SOCIETY_ID,
      },
    ] as const;

    for (const userData of demoUsers) {
      await UserModel.findOneAndUpdate(
        { email: userData.email },
        {
          $set: {
            firstName: userData.firstName,
            lastName: userData.lastName,
            phoneNumber: userData.phoneNumber,
            role: userData.role,
            emailVerified: userData.emailVerified,
            societyId: userData.societyId,
          },
          $setOnInsert: {
            userId: userData.userId,
            email: userData.email,
            password: hashedPassword,
          },
        },
        { upsert: true, new: true },
      );
    }

    // 2. Society
    await SocietyModel.findOneAndUpdate(
      { societyId: DEMO_SOCIETY_ID },
      {
        $set: {
          userId: 'usr_demo_admin',
          societyName: 'Portl Demo Residency',
          societyType: 'APARTMENT',
          primaryContactName: 'Aarav Admin',
          primaryContactNumber: '9000000001',
          primaryContactEmail: DEMO_ACCOUNT_EMAILS.ADMIN,
          establishedYear: 2022,
          addressLine: '100 Demo Boulevard, Indiranagar',
          city: 'Bengaluru',
          state: 'Karnataka',
          country: 'India',
          pincode: '560001',
          supportMail: 'support@portl.app',
          supportCall: '080-4000-1234',
          status: 'open',
        },
        $setOnInsert: {
          societyId: DEMO_SOCIETY_ID,
          societyCode: 'DEMO01',
        },
      },
      { upsert: true, new: true },
    );

    // 3. Towers
    const towers = [
      { towerId: DEMO_TOWER_ID, towerName: 'Tower A', totalFloors: 10 },
      { towerId: DEMO_TOWER_B_ID, towerName: 'Tower B', totalFloors: 12 },
    ];
    for (const tower of towers) {
      await TowerModel.findOneAndUpdate(
        { towerId: tower.towerId },
        {
          $set: {
            societyId: DEMO_SOCIETY_ID,
            towerName: tower.towerName,
            totalFloors: tower.totalFloors,
          },
          $setOnInsert: { towerId: tower.towerId },
        },
        { upsert: true, new: true },
      );
    }

    // 4. Flats
    const flats = [
      {
        flatId: DEMO_FLAT_ID,
        towerId: DEMO_TOWER_ID,
        flatNumber: 'A-101',
        floorNumber: 1,
        numberOfRooms: 3,
        numberOfBathrooms: 2,
        status: 'OCCUPIED',
      },
      {
        flatId: DEMO_FLAT_102_ID,
        towerId: DEMO_TOWER_ID,
        flatNumber: 'A-102',
        floorNumber: 1,
        numberOfRooms: 2,
        numberOfBathrooms: 2,
        status: 'OCCUPIED',
      },
      {
        flatId: DEMO_FLAT_201_ID,
        towerId: DEMO_TOWER_B_ID,
        flatNumber: 'B-201',
        floorNumber: 2,
        numberOfRooms: 3,
        numberOfBathrooms: 3,
        status: 'OCCUPIED',
      },
      {
        flatId: DEMO_FLAT_202_ID,
        towerId: DEMO_TOWER_B_ID,
        flatNumber: 'B-202',
        floorNumber: 2,
        numberOfRooms: 2,
        numberOfBathrooms: 2,
        status: 'VACANT',
      },
    ];
    for (const flat of flats) {
      await FlatModel.findOneAndUpdate(
        { flatId: flat.flatId },
        {
          $set: {
            societyId: DEMO_SOCIETY_ID,
            towerId: flat.towerId,
            flatNumber: flat.flatNumber,
            floorNumber: flat.floorNumber,
            numberOfRooms: flat.numberOfRooms,
            numberOfBathrooms: flat.numberOfBathrooms,
            status: flat.status,
          },
          $setOnInsert: { flatId: flat.flatId },
        },
        { upsert: true, new: true },
      );
    }

    // 5. Guards
    const guards = [
      {
        guardId: 'grd_demo_01',
        userId: 'usr_demo_guard',
        shiftType: 'DAY',
        gateNumber: 'Gate 1',
        aadharNumber: '000000000001',
        agencyName: 'ShieldForce Security',
      },
      {
        guardId: 'grd_demo_02',
        userId: 'usr_demo_guard_2',
        shiftType: 'NIGHT',
        gateNumber: 'Gate 2',
        aadharNumber: '000000000002',
        agencyName: 'ShieldForce Security',
      },
    ];
    for (const guard of guards) {
      await GuardModel.findOneAndUpdate(
        { userId: guard.userId },
        {
          $set: {
            societyId: DEMO_SOCIETY_ID,
            shiftType: guard.shiftType,
            gateNumber: guard.gateNumber,
            status: 'ACTIVE',
            agencyName: guard.agencyName,
            joiningDate: '2024-06-01',
            streetAddress: '100 Demo Boulevard',
            city: 'Bengaluru',
            state: 'Karnataka',
            country: 'India',
            zipCode: '560001',
            emergencyContact: '9000000099',
            policeVerificationStatus: 'VERIFIED',
          },
          $setOnInsert: {
            guardId: guard.guardId,
            userId: guard.userId,
            aadharNumber: guard.aadharNumber,
          },
        },
        { upsert: true, new: true },
      );
    }

    // 6. Residents
    const residents = [
      {
        residentId: 'res_demo_01',
        userId: 'usr_demo_resident',
        towerId: DEMO_TOWER_ID,
        flatId: DEMO_FLAT_ID,
        residentType: 'FAMILY',
        moveInDate: '2025-01-01',
        ownershipStatus: 'OWNER',
        passCode: 'RPAS-DEMO0001',
      },
      {
        residentId: 'res_demo_02',
        userId: 'usr_demo_resident_2',
        towerId: DEMO_TOWER_ID,
        flatId: DEMO_FLAT_102_ID,
        residentType: 'COUPLE',
        moveInDate: '2025-03-15',
        ownershipStatus: 'TENANT',
        passCode: 'RPAS-DEMO0002',
      },
      {
        residentId: 'res_demo_03',
        userId: 'usr_demo_resident_3',
        towerId: DEMO_TOWER_B_ID,
        flatId: DEMO_FLAT_201_ID,
        residentType: 'FAMILY',
        moveInDate: '2024-11-10',
        ownershipStatus: 'OWNER',
        passCode: 'RPAS-DEMO0003',
      },
    ];
    for (const resident of residents) {
      await ResidentModel.findOneAndUpdate(
        { userId: resident.userId },
        {
          $set: {
            societyId: DEMO_SOCIETY_ID,
            towerId: resident.towerId,
            flatId: resident.flatId,
            residentType: resident.residentType,
            moveInDate: resident.moveInDate,
            ownershipStatus: resident.ownershipStatus,
            isPrimary: true,
            docType: 'NONE',
          },
          $setOnInsert: {
            residentId: resident.residentId,
            userId: resident.userId,
            passCode: resident.passCode,
          },
        },
        { upsert: true, new: true },
      );
    }

    // 7. Family Members & Vehicles for primary demo resident
    const familyMembers = [
      {
        familyMemberId: 'fm_demo_01',
        firstName: 'Rohan',
        lastName: 'Resident',
        relationship: 'SPOUSE',
        phoneNumber: '9000000011',
        passCode: 'FPAS-DEMO0001',
      },
      {
        familyMemberId: 'fm_demo_02',
        firstName: 'Ananya',
        lastName: 'Resident',
        relationship: 'DAUGHTER',
        phoneNumber: '9000000012',
        passCode: 'FPAS-DEMO0002',
      },
    ];
    for (const member of familyMembers) {
      await FamilyMemberModel.findOneAndUpdate(
        { familyMemberId: member.familyMemberId },
        {
          $set: {
            societyId: DEMO_SOCIETY_ID,
            residentId: 'res_demo_01',
            firstName: member.firstName,
            lastName: member.lastName,
            relationship: member.relationship,
            phoneNumber: member.phoneNumber,
            towerId: DEMO_TOWER_ID,
            flatId: DEMO_FLAT_ID,
          },
          $setOnInsert: {
            familyMemberId: member.familyMemberId,
            passCode: member.passCode,
          },
        },
        { upsert: true, new: true },
      );
    }

    const vehicles = [
      {
        vehicleId: 'vhc_demo_01',
        vehicleType: 'FOUR_WHEELER',
        vehicleNumber: 'KA-01-AB-1234',
        vehicleBrand: 'Hyundai',
        vehicleModel: 'Creta',
        vehicleColor: 'White',
        parkingSlot: 'P1-101',
      },
      {
        vehicleId: 'vhc_demo_02',
        vehicleType: 'TWO_WHEELER',
        vehicleNumber: 'KA-01-XY-5678',
        vehicleBrand: 'Ather',
        vehicleModel: '450X',
        vehicleColor: 'Grey',
        parkingSlot: 'P1-101B',
      },
    ];
    for (const vehicle of vehicles) {
      await VehicleModel.findOneAndUpdate(
        { vehicleId: vehicle.vehicleId },
        {
          $set: {
            residentId: 'res_demo_01',
            vehicleType: vehicle.vehicleType,
            vehicleNumber: vehicle.vehicleNumber,
            vehicleBrand: vehicle.vehicleBrand,
            vehicleModel: vehicle.vehicleModel,
            vehicleColor: vehicle.vehicleColor,
            parkingSlot: vehicle.parkingSlot,
          },
          $setOnInsert: { vehicleId: vehicle.vehicleId },
        },
        { upsert: true, new: true },
      );
    }

    // 8. Notices
    const notices = [
      {
        noticeId: 'ntc_demo_01',
        recipient: ['residents', 'guard'],
        title: 'Annual General Meeting — This Sunday',
        description:
          'All residents are invited to the Annual General Meeting in the Clubhouse Hall at 11:00 AM to review annual maintenance budgets and upcoming community upgrades.',
        status: 'published',
        publishedOn: daysFromNow(-2).toISOString(),
      },
      {
        noticeId: 'ntc_demo_02',
        recipient: ['residents'],
        title: 'Scheduled Overhead Water Tank Cleaning',
        description:
          'Tower A and Tower B overhead water tanks will undergo routine sanitization on Wednesday from 10:00 AM to 2:00 PM. Please store water in advance.',
        status: 'published',
        publishedOn: daysFromNow(-1).toISOString(),
      },
      {
        noticeId: 'ntc_demo_03',
        recipient: ['guard'],
        title: 'Updated Night Gate Visitor Protocol',
        description:
          'All delivery riders arriving after 10:00 PM must have resident approval via the app before entry is granted at Gate 1 and Gate 2.',
        status: 'published',
        publishedOn: daysFromNow(-3).toISOString(),
      },
    ];
    for (const notice of notices) {
      await NoticeModel.findOneAndUpdate(
        { noticeId: notice.noticeId },
        {
          $set: {
            societyId: DEMO_SOCIETY_ID,
            towerIds: [DEMO_TOWER_ID, DEMO_TOWER_B_ID],
            recipient: notice.recipient,
            title: notice.title,
            description: notice.description,
            status: notice.status,
            createdBy: 'usr_demo_admin',
            publishedOn: notice.publishedOn,
          },
          $setOnInsert: { noticeId: notice.noticeId },
        },
        { upsert: true, new: true },
      );
    }

    // 9. Polls
    const polls = [
      {
        pollId: 'pol_demo_01',
        recipient: ['residents'],
        question: 'Preferred timing for weekend community yoga classes?',
        description:
          'Help us pick the most convenient morning slot at the Clubhouse lawn.',
        choiceType: 'single',
        options: [
          { optionId: 'opt_1', label: '6:30 AM – 7:30 AM', displayOrder: 0 },
          { optionId: 'opt_2', label: '7:30 AM – 8:30 AM', displayOrder: 1 },
          { optionId: 'opt_3', label: '8:30 AM – 9:30 AM', displayOrder: 2 },
        ],
        status: 'published',
        expiresAt: daysFromNow(14).toISOString(),
        publishedOn: daysFromNow(-2).toISOString(),
      },
      {
        pollId: 'pol_demo_02',
        recipient: ['residents'],
        question: 'Should we install 4 additional EV charging bays in Basement 1?',
        description: 'Proposed shared fast-chargers with pay-per-use metering.',
        choiceType: 'single',
        options: [
          { optionId: 'opt_1', label: 'Yes, approve installation', displayOrder: 0 },
          { optionId: 'opt_2', label: 'No, defer to next quarter', displayOrder: 1 },
        ],
        status: 'published',
        expiresAt: daysFromNow(10).toISOString(),
        publishedOn: daysFromNow(-1).toISOString(),
      },
    ];
    for (const poll of polls) {
      await PollModel.findOneAndUpdate(
        { pollId: poll.pollId },
        {
          $set: {
            societyId: DEMO_SOCIETY_ID,
            towerIds: [DEMO_TOWER_ID, DEMO_TOWER_B_ID],
            recipient: poll.recipient,
            question: poll.question,
            description: poll.description,
            choiceType: poll.choiceType,
            options: poll.options,
            status: poll.status,
            createdBy: 'usr_demo_admin',
            expiresAt: poll.expiresAt,
            publishedOn: poll.publishedOn,
          },
          $setOnInsert: { pollId: poll.pollId },
        },
        { upsert: true, new: true },
      );
    }

    // 10. Amenities & Bookings
    const amenities = [
      {
        amenityId: 'amn_demo_01',
        name: 'Clubhouse Lounge',
        description: 'Air-conditioned multipurpose lounge for gatherings and events.',
        category: 'CLUBHOUSE',
        type: 'INDOOR',
        location: 'Ground Floor, Central Block',
        capacity: 60,
        bookingRequired: true,
        bookingDuration: 120,
        bookingFee: 500,
      },
      {
        amenityId: 'amn_demo_02',
        name: 'Fitness Studio & Gym',
        description: 'Cardio, free weights, and functional training zone.',
        category: 'GYM',
        type: 'INDOOR',
        location: '1st Floor, Clubhouse',
        capacity: 25,
        bookingRequired: false,
        bookingDuration: 60,
        bookingFee: 0,
      },
      {
        amenityId: 'amn_demo_03',
        name: 'Swimming Pool',
        description: 'Temperature-controlled lap pool with kids splash area.',
        category: 'SWIMMING_POOL',
        type: 'OUTDOOR',
        location: 'Central Courtyard',
        capacity: 30,
        bookingRequired: true,
        bookingDuration: 60,
        bookingFee: 0,
      },
    ];
    for (const amenity of amenities) {
      await AmenityModel.findOneAndUpdate(
        { amenityId: amenity.amenityId },
        {
          $set: {
            societyId: DEMO_SOCIETY_ID,
            name: amenity.name,
            description: amenity.description,
            category: amenity.category,
            type: amenity.type,
            towerIds: [DEMO_TOWER_ID, DEMO_TOWER_B_ID],
            location: amenity.location,
            capacity: amenity.capacity,
            bookingRequired: amenity.bookingRequired,
            bookingDuration: amenity.bookingDuration,
            bookingFee: amenity.bookingFee,
            status: 'ACTIVE',
            openHours: [
              { dayOfWeek: 0, openTime: '06:00', closeTime: '22:00', isClosed: false },
              { dayOfWeek: 1, openTime: '06:00', closeTime: '22:00', isClosed: false },
              { dayOfWeek: 2, openTime: '06:00', closeTime: '22:00', isClosed: false },
              { dayOfWeek: 3, openTime: '06:00', closeTime: '22:00', isClosed: false },
              { dayOfWeek: 4, openTime: '06:00', closeTime: '22:00', isClosed: false },
              { dayOfWeek: 5, openTime: '06:00', closeTime: '22:00', isClosed: false },
              { dayOfWeek: 6, openTime: '06:00', closeTime: '22:00', isClosed: false },
            ],
          },
          $setOnInsert: { amenityId: amenity.amenityId },
        },
        { upsert: true, new: true },
      );
    }

    const bookings = [
      {
        bookingId: 'abk_demo_01',
        amenityId: 'amn_demo_01',
        userId: 'usr_demo_resident',
        startTime: daysFromNow(2),
        endTime: new Date(daysFromNow(2).getTime() + 2 * 60 * 60 * 1000),
        attendeesCount: 15,
        status: 'CONFIRMED',
        paymentStatus: 'PAID',
        notes: 'Family birthday get-together',
      },
      {
        bookingId: 'abk_demo_02',
        amenityId: 'amn_demo_03',
        userId: 'usr_demo_resident',
        startTime: daysFromNow(1),
        endTime: new Date(daysFromNow(1).getTime() + 60 * 60 * 1000),
        attendeesCount: 2,
        status: 'CONFIRMED',
        paymentStatus: 'PAID',
        notes: 'Morning swim slot',
      },
    ];
    for (const booking of bookings) {
      await AmenityBookingModel.findOneAndUpdate(
        { bookingId: booking.bookingId },
        {
          $set: {
            amenityId: booking.amenityId,
            societyId: DEMO_SOCIETY_ID,
            userId: booking.userId,
            startTime: booking.startTime,
            endTime: booking.endTime,
            attendeesCount: booking.attendeesCount,
            status: booking.status,
            paymentStatus: booking.paymentStatus,
            notes: booking.notes,
          },
          $setOnInsert: { bookingId: booking.bookingId },
        },
        { upsert: true, new: true },
      );
    }

    // 11. Complaints
    const complaints = [
      {
        complaintId: 'cmp_demo_01',
        category: 'HOUSEKEEPING',
        subject: 'Tower A lobby lighting flickering',
        description:
          'Two ceiling LED panels near the Tower A ground floor elevator have been flickering since yesterday evening.',
        status: 'IN_PROGRESS',
        priority: 'medium',
        reportedBy: 'usr_demo_resident',
        assignedTo: 'usr_demo_admin',
        flatId: DEMO_FLAT_ID,
        unitNumber: 'A-101',
        timeline: [
          {
            title: 'Complaint Registered',
            description: 'Issue logged by resident of A-101.',
            status: 'PENDING',
            updatedBy: 'usr_demo_resident',
            createdAt: daysFromNow(-2).toISOString(),
          },
          {
            title: 'Electrician Assigned',
            description: 'Maintenance team scheduled replacement for today.',
            status: 'IN_PROGRESS',
            updatedBy: 'usr_demo_admin',
            createdAt: daysFromNow(-1).toISOString(),
          },
        ],
      },
      {
        complaintId: 'cmp_demo_02',
        category: 'SECURITY',
        subject: 'Visitor boom barrier sensor slow at Gate 2',
        description:
          'The RFID reader at Gate 2 takes several seconds to trigger during evening peak hours.',
        status: 'PENDING',
        priority: 'high',
        reportedBy: 'usr_demo_resident_2',
        flatId: DEMO_FLAT_102_ID,
        unitNumber: 'A-102',
        timeline: [
          {
            title: 'Complaint Registered',
            description: 'Reported for security maintenance review.',
            status: 'PENDING',
            updatedBy: 'usr_demo_resident_2',
            createdAt: hoursFromNow(-6).toISOString(),
          },
        ],
      },
    ];
    for (const complaint of complaints) {
      await ComplaintModel.findOneAndUpdate(
        { complaintId: complaint.complaintId },
        {
          $set: {
            societyId: DEMO_SOCIETY_ID,
            category: complaint.category,
            subject: complaint.subject,
            description: complaint.description,
            status: complaint.status,
            priority: complaint.priority,
            reportedBy: complaint.reportedBy,
            assignedTo: complaint.assignedTo,
            towerIds: [DEMO_TOWER_ID],
            flatId: complaint.flatId,
            unitNumber: complaint.unitNumber,
            timeline: complaint.timeline,
          },
          $setOnInsert: { complaintId: complaint.complaintId },
        },
        { upsert: true, new: true },
      );
    }

    // 12. Helpdesk Tickets
    const tickets = [
      {
        ticketId: 'tkt_demo_01',
        category: 'PLUMBING',
        subject: 'Kitchen sink tap dripping in A-101',
        description:
          'The hot-water mixer valve in the kitchen sink has a slow leak.',
        status: 'OPEN',
        reportedBy: 'usr_demo_resident',
        timeline: [
          {
            title: 'Ticket Opened',
            description: 'Awaiting plumber slot assignment.',
            status: 'OPEN',
            updatedBy: 'usr_demo_resident',
            createdAt: hoursFromNow(-4).toISOString(),
          },
        ],
      },
      {
        ticketId: 'tkt_demo_02',
        category: 'ELECTRICAL',
        subject: 'Intercom handset replacement',
        description: 'Lobby intercom buzzer in A-102 was not ringing.',
        status: 'RESOLVED',
        reportedBy: 'usr_demo_resident_2',
        assignedTo: 'usr_demo_admin',
        timeline: [
          {
            title: 'Ticket Opened',
            description: 'Intercom check requested.',
            status: 'OPEN',
            updatedBy: 'usr_demo_resident_2',
            createdAt: daysFromNow(-4).toISOString(),
          },
          {
            title: 'Resolved',
            description: 'Replaced faulty handset and tested connection.',
            status: 'RESOLVED',
            updatedBy: 'usr_demo_admin',
            createdAt: daysFromNow(-3).toISOString(),
          },
        ],
      },
    ];
    for (const ticket of tickets) {
      await HelpdeskTicketModel.findOneAndUpdate(
        { ticketId: ticket.ticketId },
        {
          $set: {
            societyId: DEMO_SOCIETY_ID,
            category: ticket.category,
            subject: ticket.subject,
            description: ticket.description,
            status: ticket.status,
            reportedBy: ticket.reportedBy,
            assignedTo: ticket.assignedTo,
            timeline: ticket.timeline,
          },
          $setOnInsert: { ticketId: ticket.ticketId },
        },
        { upsert: true, new: true },
      );
    }

    // 13. Visitors & Visitor Logs
    const visitors = [
      { visitorId: 'vst_demo_01', name: 'Rahul Verma', mobile: '9880011221' },
      { visitorId: 'vst_demo_02', name: 'Amazon Delivery', mobile: '9880011222' },
      { visitorId: 'vst_demo_03', name: 'Uber Cab KA01', mobile: '9880011223' },
      { visitorId: 'vst_demo_04', name: 'Lakshmi Housekeeping', mobile: '9880011224' },
    ];
    for (const visitor of visitors) {
      await VisitorModel.findOneAndUpdate(
        { visitorId: visitor.visitorId },
        {
          $set: {
            societyId: DEMO_SOCIETY_ID,
            name: visitor.name,
            mobile: visitor.mobile,
          },
          $setOnInsert: { visitorId: visitor.visitorId },
        },
        { upsert: true, new: true },
      );
    }

    const visitorLogs = [
      {
        logId: 'vlg_demo_01',
        visitorId: 'vst_demo_01',
        name: 'Rahul Verma',
        mobile: '9880011221',
        flatId: DEMO_FLAT_ID,
        residentId: 'res_demo_01',
        createdBy: 'usr_demo_resident',
        type: 'guest',
        purpose: 'Dinner visit',
        passCode: 'VPAS-1001',
        status: 'approved',
        validFrom: hoursFromNow(-1).toISOString(),
        validTo: hoursFromNow(8).toISOString(),
        entries: [],
      },
      {
        logId: 'vlg_demo_02',
        visitorId: 'vst_demo_02',
        name: 'Amazon Delivery',
        mobile: '9880011222',
        flatId: DEMO_FLAT_ID,
        residentId: 'res_demo_01',
        createdBy: 'usr_demo_guard',
        type: 'delivery',
        purpose: 'Parcel delivery',
        passCode: 'VPAS-1002',
        status: 'pending',
        entries: [],
      },
      {
        logId: 'vlg_demo_03',
        visitorId: 'vst_demo_03',
        name: 'Uber Cab KA01',
        mobile: '9880011223',
        flatId: DEMO_FLAT_102_ID,
        residentId: 'res_demo_02',
        createdBy: 'usr_demo_guard',
        type: 'cab',
        purpose: 'Resident pickup',
        passCode: 'VPAS-1003',
        status: 'active',
        entries: [
          {
            enteredAt: hoursFromNow(-0.5).toISOString(),
            scannedBy: 'usr_demo_guard',
          },
        ],
      },
      {
        logId: 'vlg_demo_04',
        visitorId: 'vst_demo_04',
        name: 'Lakshmi Housekeeping',
        mobile: '9880011224',
        flatId: DEMO_FLAT_ID,
        residentId: 'res_demo_01',
        createdBy: 'usr_demo_resident',
        type: 'service_staff',
        purpose: 'Daily domestic help',
        passCode: 'VPAS-1004',
        status: 'completed',
        entries: [
          {
            enteredAt: hoursFromNow(-5).toISOString(),
            exitedAt: hoursFromNow(-3).toISOString(),
            scannedBy: 'usr_demo_guard',
          },
        ],
      },
    ];
    for (const log of visitorLogs) {
      await VisitorLogModel.findOneAndUpdate(
        { logId: log.logId },
        {
          $set: {
            societyId: DEMO_SOCIETY_ID,
            visitorId: log.visitorId,
            name: log.name,
            mobile: log.mobile,
            flatId: log.flatId,
            residentId: log.residentId,
            createdBy: log.createdBy,
            type: log.type,
            purpose: log.purpose,
            passCode: log.passCode,
            status: log.status,
            entries: log.entries,
            validFrom: log.validFrom,
            validTo: log.validTo,
          },
          $setOnInsert: { logId: log.logId },
        },
        { upsert: true, new: true },
      );
    }

    // 14. Socials Posts
    const posts = [
      {
        id: 'post_demo_01',
        createdBy: 'usr_demo_admin',
        content:
          'Welcome to Portl Demo Residency! Check out the newly renovated Clubhouse Lounge and share your thoughts in the open community polls.',
        likedBy: ['usr_demo_resident', 'usr_demo_guard'],
        comments: [
          {
            id: 'cmt_demo_01',
            createdBy: 'usr_demo_resident',
            content: 'The new lounge lighting looks great!',
          },
        ],
      },
      {
        id: 'post_demo_02',
        createdBy: 'usr_demo_resident',
        content:
          'Anyone interested in joining a morning badminton group on Saturdays at 7:00 AM?',
        likedBy: ['usr_demo_resident_2', 'usr_demo_resident_3'],
        comments: [
          {
            id: 'cmt_demo_02',
            createdBy: 'usr_demo_resident_2',
            content: 'Count me in!',
          },
        ],
      },
    ];
    for (const post of posts) {
      await PostModel.findOneAndUpdate(
        { id: post.id },
        {
          $set: {
            societyId: DEMO_SOCIETY_ID,
            createdBy: post.createdBy,
            content: post.content,
            images: [],
            likedBy: post.likedBy,
            comments: post.comments,
          },
          $setOnInsert: { id: post.id },
        },
        { upsert: true, new: true },
      );
    }

    console.log(
      'Demo society, accounts, towers, flats, notices, polls, amenities, bookings, complaints, tickets, visitors, and posts seeded successfully.',
    );
  } finally {
    await mongoose.disconnect();
  }
}

runDemoSeed().catch((err: unknown) => {
  console.error('Failed to seed demo data:', err);
  process.exit(1);
});
