import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { TerritoriesModule } from './territories/territories.module';
import { LeadsModule } from './leads/leads.module';
import { KnowledgeModule } from './knowledge/knowledge.module';
import { TelephonyModule } from './telephony/telephony.module';
import { KpiModule } from './kpi/kpi.module';
import { ConfigModule } from '@nestjs/config';
import { User } from './users/user.entity';
import { Territory } from './territories/territory.entity';
import { Lead } from './leads/lead.entity';
import { Knowledge } from './knowledge/knowledge.entity';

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
      entities: [User, Territory, Lead, Knowledge],
      synchronize: true,
    }),
    UsersModule,
    AuthModule,
    TerritoriesModule,
    LeadsModule,
    KnowledgeModule,
    TelephonyModule,
    KpiModule,
  ],
})
export class AppModule {}
