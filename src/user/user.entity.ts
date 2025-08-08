import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Post } from 'src/post/post.entity';
import { Profile } from 'src/profile/profile.entity';
import {
  Column,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@ObjectType()
@Entity('users')
export class User {
  constructor(partial?: Partial<User>) {
    Object.assign(this, partial);
  }

  @Field(() => Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field(() => String)
  @Column({ type: 'varchar', nullable: false, unique: true })
  username: string;

  @Field(() => String)
  @Column({ nullable: false, unique: true })
  email: string;

  @Field(() => String)
  @Column({ nullable: false })
  password: string;

  @Field(() => Profile)
  @OneToOne(() => Profile, (profile) => profile.user)
  profile?: Promise<Profile>;

  @Field(() => [Post])
  @OneToMany(() => Post, (post) => post.user)
  posts?: Post[];
}
