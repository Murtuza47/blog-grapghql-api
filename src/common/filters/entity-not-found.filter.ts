/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { ArgumentsHost, Catch, NotFoundException } from '@nestjs/common';
import { GqlExceptionFilter } from '@nestjs/graphql';
import { EntityNotFoundError } from 'typeorm';

@Catch(EntityNotFoundError)
export class EntityNotFoundFilter<EntityNotFoundError>
  implements GqlExceptionFilter
{
  catch(exception: EntityNotFoundError, host: ArgumentsHost) {
    return new NotFoundException('Entity not found');
  }
}
