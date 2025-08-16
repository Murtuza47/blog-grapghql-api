import { Role } from 'src/common/enums/role.enum';

export type TRequestUser = {
  id: number;
  email: string;
  role: Role;
};
