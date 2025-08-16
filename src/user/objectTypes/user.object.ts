import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Post } from '../../post/post.entity';
import { Profile } from '../../profile/profile.entity';
import { Role } from 'src/common/enums/role.enum';

@ObjectType()
export class UserObject {
  @Field(() => Int)
  id: number;

  @Field(() => String)
  username: string;

  @Field(() => String)
  email: string;

  @Field(() => Profile)
  profile?: Promise<Profile>;

  @Field(() => [Post])
  posts?: Post[];

  @Field(() => Role)
  role?: string;
}
