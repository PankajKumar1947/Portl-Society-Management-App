import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UsePipes,
  UseGuards,
  ForbiddenException,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserRoles } from '@repo/schema';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ZodValidationPipe } from '../zod-validation.pipe';
import {
  ApiCreateUser,
  ApiFindAllUsers,
  ApiFindOneUser,
  ApiUpdateUser,
  ApiDeleteUser,
} from './user.docs';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { TokenPayload } from '../shared/token/token.service';

@ApiTags('Users')
@ApiBearerAuth('JWT-auth')
@Controller('users')
@UseGuards(JwtGuard, RolesGuard)
@UsePipes(new ZodValidationPipe())
export class UserController {
  constructor(private readonly userService: UserService) {}

  private assertSelfOrAdmin(currentUser: TokenPayload, targetUserId: string) {
    const isAdmin =
      currentUser.role === UserRoles.ADMIN ||
      currentUser.role === UserRoles.SUPER_ADMIN;
    if (!isAdmin && currentUser.userId !== targetUserId) {
      throw new ForbiddenException('Access denied');
    }
  }

  @Post()
  @Roles(UserRoles.ADMIN)
  @ApiCreateUser()
  async create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get('me')
  @ApiOperation({ summary: 'Get current authenticated user profile' })
  async findMe(@CurrentUser('userId') userId: string) {
    return this.userService.findOne(userId);
  }

  @Get()
  @Roles(UserRoles.ADMIN)
  @ApiFindAllUsers()
  async findAll() {
    return this.userService.findAll();
  }

  @Get(':userId')
  @ApiFindOneUser()
  async findOne(
    @Param('userId') userId: string,
    @CurrentUser() currentUser: TokenPayload,
  ) {
    this.assertSelfOrAdmin(currentUser, userId);
    return this.userService.findOne(userId);
  }

  @Patch(':userId')
  @ApiUpdateUser()
  async update(
    @Param('userId') userId: string,
    @Body() updateUserDto: UpdateUserDto,
    @CurrentUser() currentUser: TokenPayload,
  ) {
    this.assertSelfOrAdmin(currentUser, userId);
    return this.userService.update(userId, updateUserDto);
  }

  @Delete(':userId')
  @Roles(UserRoles.ADMIN)
  @ApiDeleteUser()
  async remove(@Param('userId') userId: string) {
    return this.userService.remove(userId);
  }
}
