import { Role } from 'src/common/enums/role.enum';
import { Post } from 'src/post/post.entity';
import { Profile } from 'src/profile/profile.entity';
import {
  Column,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('users')
export class User {
  constructor(partial?: Partial<User>) {
    Object.assign(this, partial);
  }

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', nullable: false, unique: true })
  username: string;

  @Column({ nullable: false, unique: true })
  email: string;

  @Column({ nullable: false })
  password: string;

  @OneToOne(() => Profile, (profile) => profile.user)
  profile?: Promise<Profile>;

  @OneToMany(() => Post, (post) => post.user)
  posts?: Post[];

  @Column({ nullable: false, default: 'user', enum: Object.values(Role) })
  role: Role;
}
