import { Field, Int, ObjectType, registerEnumType } from '@nestjs/graphql';
import { Gender } from 'src/common/enums/gender.enum';
import { User } from 'src/user/user.entity';
import {
  Column,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

registerEnumType(Gender, {
  name: 'Gender',
  description: 'The gender of the user',
});

@ObjectType()
@Entity('profiles')
export class Profile {
  @Field(() => Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field(() => String)
  @Column({ nullable: false })
  user_id: number;

  @OneToOne(() => User, (user) => user.profile, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Field(() => String)
  @Column({ nullable: false })
  first_name: string;

  @Field(() => String)
  @Column({ nullable: false })
  last_name: string;

  @Field(() => String)
  @Column({ nullable: false, unique: true })
  email: string;

  @Field(() => Date, { nullable: true })
  @Column({ type: 'timestamp', nullable: true })
  date_of_birth?: Date;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  tax_code?: string;

  @Field(() => Gender, { nullable: true })
  @Column({ nullable: true, enum: ['male', 'female'] })
  gender?: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  address?: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  place_of_birth?: string;

  @Field(() => String, { nullable: true })
  @Column({ nullable: true })
  phone_number?: string;
}
