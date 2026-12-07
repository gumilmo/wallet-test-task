import { Injectable } from '@nestjs/common';
import { IAccountService } from '../../contracts/interfaces/services/account-service.interface.js';
import { AccountRepository } from '../../domain/repositories/account.repository.js';
import { AccountDto, Currency } from '../../contracts/dto/account.dto.js';

@Injectable()
export class AccountService implements IAccountService {
  constructor(private readonly repository: AccountRepository) {}

  async getAccountsByUserId(userId: number): Promise<AccountDto[]> {
  	try {
	  // TODO тяжелая трансформация. Сделать через запрос
	  const result = (await this.repository.getAccountsByUserId(userId)).map(a => ({
		id: a.id,
		userId: a.userId,
		currency: a.currency,
		incomingTransaction: a.incoming,
		outcomingTransaction: a.outcoming,
		outcominAmount: a.outcoming.map(x => x.amount.toNumber()),
		incomingAmount: a.incoming.map(x => x.amount.toNumber()),
	  })).map(x => ({
		id: x.id,
		userId: x.userId,
		currency: x.currency as Currency,
		balance: x.incomingAmount.reduce((a, c) => a + c, 0) - x.outcominAmount.reduce((a, c) => a + c, 0),
		transactions: [
		  ...x.incomingTransaction.map(t => ({ amount: t.amount.toNumber(), createdAt: t.createdAt })),
		  ...x.outcomingTransaction.map(t => ({ amount: t.amount.toNumber(), createdAt: t.createdAt}))
		]
	  }));

	  return result; 
	} catch (e) {

	  throw new Error('Unable to get accounts of user ' + userId);
	}
  }
}
