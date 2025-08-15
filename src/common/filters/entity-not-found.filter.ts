/* eslint-disable @typescript-eslint/no-unused-vars */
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
