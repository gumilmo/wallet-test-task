import { Injectable } from '@nestjs/common';
import { IAccountService } from '../../contracts/interfaces/services/account-service.interface.js';
import { AccountRepository } from '../../domain/repositories/account.repository.js';
import { AccountDto, Currency } from '../../contracts/dto/account.dto.js';

@Injectable()
export class AccountService implements IAccountService {
  constructor(private readonly repository: AccountRepository) {}

  async getAccountsByUserId(userId: number): Promise<AccountDto[]> {
  	try {
	  const result = await this.repository.getAccountsByUserId(userId);

	  return result.map(a => ({ id: a.id, userId: a.userId, currency: a.currency as Currency})); 
	} catch (e) {

	  throw new Error('Unable to get accounts of user ' + userId);
	}
  }
}
