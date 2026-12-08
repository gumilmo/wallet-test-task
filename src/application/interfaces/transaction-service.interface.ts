import { TransactionId } from "../../common/types.js";
import {
  CreateChargeTransactionDto,
  CreateDepositTransactionDto,
  CreateSendTransactionDto,
  TransactionInfoDto,
} from "../dto/transactions.dto.js";

export interface ITransactionService {
  getById(id: number): Promise<TransactionInfoDto | null>;

  createDepositTransaction(
    data: CreateDepositTransactionDto,
  ): Promise<TransactionId>;

  createChargeTransaction(
    data: CreateChargeTransactionDto,
  ): Promise<TransactionId>;

  createSendTransaction(data: CreateSendTransactionDto): Promise<TransactionId>;

  completeTransaction(payload: { transactionId: number }): Promise<void>;
}
