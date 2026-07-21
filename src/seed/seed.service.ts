// seed.service.ts
import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { UserService } from '../user/user.service';

@Injectable()
export class SeedService implements OnModuleInit {
  private readonly logger = new Logger(SeedService.name);

  constructor(private readonly usersService: UserService) {}

  async onModuleInit(): Promise<void> {
    const skip = process.env.SKIP_SEED?.toLowerCase() === 'true';
    if (skip) return;

    try {
      await this.ensureAdmin();
    } catch (e) {
      this.logger.error('Error during seeding', e);
      this.logger.log(
        'Seeding failed, but application will continue to run. Please check the error above.',
      );
    }
  }

  async ensureAdmin(): Promise<void> {
    const email = process.env.ADMIN_EMAIL ?? 'admin@example.com';
    const rawPassword = process.env.ADMIN_PASSWORD ?? 'ChangeMe123!';
    const existing = await this.usersService.getUserByEmail(email);

    if (existing) {
      this.logger.log(`Admin user already exists: ${email}`);
      return;
    }

    const adminDto = {
      email,
      password: rawPassword,
      name: 'Administrator',
      role: 'ADMIN',
    };

    const created = await this.usersService.createUser({ ...adminDto });
    if (created) {
      this.logger.log(`Created admin user: ${email}`);
    } else {
      this.logger.log(`Admin user already exists (conflict): ${email}`);
    }
  }
}
