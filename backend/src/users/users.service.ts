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
    name?: string;
    phone?: string;
    location?: string;
    territory?: string;
    role?: Role;
  }) {
    const { email, name, phone, location, territory, role } = data;
    const existing = await this.usersRepo.findOne({ where: { email } });
    if (existing) throw new BadRequestException('User already exists');

    const token = randomBytes(32).toString('hex');
    const inviteExpiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7);

    const user = this.usersRepo.create({
      email,
      name,
      phone,
      location,
      territory,
      role: role || Role.SALES,
      inviteToken: token,
      inviteExpiresAt,
      active: false,
    });

    await this.usersRepo.save(user);
    const inviteUrl = `${process.env.FRONTEND_URL}/auth/invite?token=${token}&email=${encodeURIComponent(email)}`;
    await this.mailer.sendInviteMail(email, inviteUrl);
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
    user.inviteToken = null;
    user.inviteExpiresAt = null;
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

  async findAll() {
    return this.usersRepo.find();
  }
}