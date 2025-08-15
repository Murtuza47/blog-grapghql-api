import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Tag } from 'src/tag/tag.entity';
import { UserObject } from 'src/user/objectTypes/user.object';
import { User } from 'src/user/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@ObjectType()
@Entity('posts')
export class Post {
  @Field(() => Int)
  @PrimaryGeneratedColumn()
  id: number;

  @Field(() => String)
  @Column({ nullable: false })
  title: string;

  @Field(() => String)
  @Column({ nullable: false })
  content: string;

  @Field(() => String)
  @Column({ nullable: false })
  user_id: number;

  @Field(() => UserObject)
  @ManyToOne(() => User, (user) => user.posts)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Field(() => [Tag])
  @ManyToMany(() => Tag)
  @JoinTable({
    name: 'posts_tags',
    joinColumn: { name: 'post_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'tag_id', referencedColumnName: 'id' },
  })
  tags?: Tag[];

  @Field(() => Date, { nullable: true })
  @CreateDateColumn()
  created_at: Date;
}
