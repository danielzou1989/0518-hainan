import { Column, Entity, Index } from 'typeorm';

import { BaseEntity } from '../../database/entities/base.entity';
import { Permission, UserRole, UserStatus, UserType } from '../auth.types';

@Entity({ name: 'users' })
export class UserEntity extends BaseEntity {
  @Index({ unique: true })
  @Column({ type: 'varchar', length: 255 })
  email!: string;

  @Column({ name: 'password_hash', type: 'varchar', length: 255 })
  passwordHash!: string;

  @Column({ name: 'display_name', type: 'varchar', length: 120 })
  displayName!: string;

  @Column({ name: 'user_type', type: 'varchar', length: 32 })
  userType!: UserType;

  @Column({ type: 'varchar', length: 64 })
  role!: UserRole;

  @Column({ type: 'varchar', length: 32, default: 'active' })
  status!: UserStatus;

  @Column({ type: 'simple-array', default: '' })
  permissions!: Permission[];

  @Column({ name: 'phone', type: 'varchar', length: 32, nullable: true })
  phone!: string | null;

  @Column({
    name: 'organization_name',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  organizationName!: string | null;
}
