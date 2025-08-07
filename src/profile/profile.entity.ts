import { User } from 'src/user/user.entity';
import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('profiles')
export class Profile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  user_id: number;

  @OneToOne(() => User, (user) => user.profile, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ nullable: false })
  first_name: string;

  @Column({ nullable: false })
  last_name: string;

  @Column({ nullable: false, unique: true })
  email: string;

  @Column({ type: 'timestamp', nullable: true })
  date_of_birth?: Date;

  @Column({ nullable: true })
  tax_code?: string;

  @Column({ nullable: true, enum: ['male', 'female'] })
  gender?: string;

  @Column({ nullable: true })
  address?: string;

  @Column({ nullable: true })
  place_of_birth?: string;

  @Column({ nullable: true })
  phone_number?: string;
}
