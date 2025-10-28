import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, Role } from './user.entity';
import { randomBytes } from 'crypto';
import * as bcrypt from 'bcrypt';
import { MailerService } from '../shared/mailer.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private usersRepo: Repository<User>,
    private mailer: MailerService,
  ) {}

  async createInvite(data: {
    email: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
    location?: string;
    territoryId?: string;
    role?: Role;
  }, creatorUserId?: string, creatorRole?: string) {
    const { email, firstName, lastName, phone, location, territoryId, role } = data;
    const existing = await this.usersRepo.findOne({ where: { email } });
    if (existing) throw new BadRequestException('User already exists');

    // Role-based restrictions
    if (creatorRole === 'territory_admin') {
      // Territory Admin can only create Sales Rep and Territory Manager
      if (role !== 'sales_representative' && role !== 'territory_manager') {
        throw new BadRequestException('Territory Admin can only create Sales Representatives and Territory Managers');
      }
      // Territory Admin can only assign to their own territory
      if (territoryId) {
        // TODO: Verify territoryId belongs to this territory admin
      }
    } else if (creatorRole === 'corporate_admin') {
      // Corporate Admin can create any role
      // No restrictions
    } else {
      throw new BadRequestException('Insufficient permissions to create users');
    }

    const token = randomBytes(32).toString('hex');
    const inviteExpiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7);

    const user = this.usersRepo.create({
      email,
      firstName,
      lastName,
      phone,
      location,
      role: (role as Role) || Role.SALES_REP,
      inviteToken: token,
      inviteExpiresAt,
      active: true,
    });

    await this.usersRepo.save(user);
    const inviteUrl = `${process.env.FRONTEND_URL}/auth/invite?token=${token}&email=${encodeURIComponent(email)}`;
    // Temporarily disable email sending for testing
    try {
      await this.mailer.sendInviteMail(email, inviteUrl);
    } catch (error) {
      console.log('Email sending failed, but user created successfully:', error instanceof Error ? error.message : String(error));
    }
    return user;
  }

  async setPasswordFromInvite(token: string, email: string, password: string) {
    const user = await this.usersRepo.findOne({
      where: { inviteToken: token, email },
    });
    if (!user) throw new BadRequestException('Invalid token or email');
    if (user.inviteExpiresAt && user.inviteExpiresAt < new Date())
      throw new BadRequestException('Invite expired');

    const hash = await bcrypt.hash(password, 10);
    user.passwordHash = hash;
    user.inviteToken = undefined;
    user.inviteExpiresAt = undefined;
    user.active = true;

    await this.usersRepo.save(user);
    return { ok: true };
  }

  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
  ) {
    const user = await this.usersRepo.findOne({ where: { id: userId } });
    if (!user) throw new UnauthorizedException('User not found');
    const match = await bcrypt.compare(currentPassword, user.passwordHash || '');
    if (!match) throw new BadRequestException('Current password incorrect');
    user.passwordHash = await bcrypt.hash(newPassword, 10);
    await this.usersRepo.save(user);
    return { ok: true };
  }

  async validateUser(email: string, password: string) {
    const user = await this.usersRepo.findOne({ where: { email } });
    if (!user || !user.passwordHash) return null;
    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) return null;
    return user;
  }

  async findAll(userRole?: string, userId?: string) {
    if (userRole === 'corporate_admin') {
      // Corporate admin can see all users
      return this.usersRepo.find();
    } else if (userRole === 'business_head') {
      // Business head can see only their territory admins
      return this.usersRepo.find({
        where: { businessHeadId: userId },
        relations: ['assignedTerritories']
      });
    } else if (userRole === 'territory_admin') {
      // Territory admin can see only users in their territory
      return this.usersRepo
        .createQueryBuilder('user')
        .leftJoin('user.assignedTerritories', 'territory')
        .where('territory.territoryAdminId = :userId', { userId })
        .andWhere('user.role IN (:...roles)', { 
          roles: ['territory_manager', 'sales_representative'] 
        })
        .getMany();
    } else {
      // Territory manager and sales rep cannot see team
      return [];
    }
  }

  async getDashboardStats(userRole?: string, userId?: string) {
    let userCount = 0;
    let activeUserCount = 0;
    let allUsers: any[] = [];

    if (userRole === 'corporate_admin') {
      // Corporate Admin can see all stats
      [userCount, activeUserCount, allUsers] = await Promise.all([
        this.usersRepo.count(),
        this.usersRepo.count({ where: { active: true } }),
        this.usersRepo.find()
      ]);
    } else if (userRole === 'business_head') {
      // Business head sees stats for their team
      allUsers = await this.usersRepo.find({
        where: { businessHeadId: userId }
      });
      userCount = allUsers.length;
      activeUserCount = allUsers.filter(u => u.active).length;
    } else if (userRole === 'territory_admin') {
      // Territory admin sees stats for their territory
      allUsers = await this.usersRepo
        .createQueryBuilder('user')
        .leftJoin('user.assignedTerritories', 'territory')
        .where('territory.territoryAdminId = :userId', { userId })
        .andWhere('user.role IN (:...roles)', { 
          roles: ['territory_manager', 'sales_representative'] 
        })
        .getMany();
      userCount = allUsers.length;
      activeUserCount = allUsers.filter(u => u.active).length;
    } else {
      // Others see minimal stats
      userCount = 1;
      activeUserCount = 1;
      allUsers = [];
    }

    return {
      totalUsers: userCount,
      activeUsers: activeUserCount,
      users: allUsers
    };
  }

  async findByBusinessHead(businessHeadId: string) {
    // Business Head can see territory admins under their territories
    // For now, return all territory admins (this should be filtered by assigned territories)
    return this.usersRepo.find({
      where: { role: Role.TERRITORY_ADMIN }
    });
  }

  async findByTerritoryAdmin(territoryAdminId: string) {
    // Territory Admin can see territory managers and sales reps in their territory
    // For now, return all territory managers and sales reps (this should be filtered by territory)
    return this.usersRepo.find({
      where: [
        { role: Role.TERRITORY_MANAGER },
        { role: Role.SALES_REP }
      ]
    });
  }

  async findByTerritoryManager(territoryManagerId: string) {
    // Territory Manager can see sales reps in their territory
    // For now, return all sales reps (this should be filtered by territory)
    return this.usersRepo.find({
      where: { role: Role.SALES_REP }
    });
  }

  async findById(userId: string) {
    // Sales Rep can only see themselves
    const user = await this.usersRepo.findOne({ where: { id: userId } });
    return user ? [user] : [];
  }
}