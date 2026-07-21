import { Request as ExpressRequest } from 'express';
import { GetUserDTO } from '../user/dto/get-user';
export type AuthenticatedRequest = ExpressRequest & { user?: GetUserDTO };
