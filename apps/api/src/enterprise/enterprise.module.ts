import { Module } from '@nestjs/common';

import { AuthModule } from '../auth/auth.module';
import { EnterpriseController } from './enterprise.controller';

@Module({
  imports: [AuthModule],
  controllers: [EnterpriseController],
})
export class EnterpriseModule {}
