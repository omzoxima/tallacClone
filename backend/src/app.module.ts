import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { TerritoriesModule } from './territories/territories.module';
import { KnowledgeModule } from './knowledge/knowledge.module';
import { TelephonyModule } from './telephony/telephony.module';
import { CompanyModule } from './company/company.module';
import { ProspectModule } from './prospect/prospect.module';
import { CallLogModule } from './calllog/calllog.module';
import { ConfigModule } from '@nestjs/config';
import { User, Role } from './users/user.entity';
import { Territory } from './territories/territory.entity';
import { Knowledge } from './knowledge/knowledge.entity';
import { Company } from './company/company.entity';
import { Prospect } from './prospect/prospect.entity';
import { CallLog } from './calllog/calllog.entity';
import { TelephonyLine } from './telephony/telephony.entity';
import * as bcrypt from 'bcrypt';
import { DataSource } from 'typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASS || 'postgres',
      database: process.env.DB_NAME || 'tallac',
      entities: [
        User, 
        Territory, 
        Knowledge, 
        Company, 
        Prospect, 
        CallLog, 
        TelephonyLine
      ],
      synchronize: true,
    }),
    UsersModule,
    AuthModule,
    TerritoriesModule,
    KnowledgeModule,
    TelephonyModule,
    CompanyModule,
    ProspectModule,
    CallLogModule,
  ],
})
export class AppModule implements OnModuleInit {
  constructor(private dataSource: DataSource) {}

  // Seed users for all roles
  async onModuleInit() {
    const repo = this.dataSource.getRepository(User);
    const defaultPassword = 'password123';
    const hash = await bcrypt.hash(defaultPassword, 10);

    const users = [
      {
        firstName: 'Corporate',
        lastName: 'Admin',
        email: 'corporate@tallac.com',
        role: Role.CORPORATE,
        password: defaultPassword
      },
      {
        firstName: 'Business',
        lastName: 'Head',
        email: 'business@tallac.com',
        role: Role.BUSINESS_HEAD,
        password: defaultPassword
      },
      {
        firstName: 'Territory',
        lastName: 'Admin',
        email: 'territory.admin@tallac.com',
        role: Role.TERRITORY_ADMIN,
        password: defaultPassword
      },
      {
        firstName: 'Territory',
        lastName: 'Manager',
        email: 'territory.manager@tallac.com',
        role: Role.TERRITORY_MANAGER,
        password: defaultPassword
      },
      {
        firstName: 'Sales',
        lastName: 'Representative',
        email: 'sales.rep@tallac.com',
        role: Role.SALES_REP,
        password: defaultPassword
      }
    ];

    for (const userData of users) {
      const existing = await repo.findOne({ where: { email: userData.email } });
      if (!existing) {
        const user = repo.create({
          firstName: userData.firstName,
          lastName: userData.lastName,
          email: userData.email,
          passwordHash: hash,
          role: userData.role,
          active: true,
        });
        await repo.save(user);
        // eslint-disable-next-line no-console
        console.log(`Seeded ${userData.role}:`, userData.email);
      }
    }
  }
}
