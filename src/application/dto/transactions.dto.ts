import { Field, InputType, Int, ObjectType } from "@nestjs/graphql";

export type TransactionStatus = "NEW" | "COMPLETE" | "HELD" | "FAILED";
export type TransactionType = "INCOMING" | "OUTCOMING" | "BETWEEN_USERS";

@ObjectType()
export class TransactionDto {
  @Field()
  amount: number;

  @Field()
  createdAt: Date;
}

@ObjectType()
export class TransactionInfoDto {
  @Field(() => Int)
  id: number;

  @Field()
  amount: number;

  @Field(() => Int, { nullable: true })
  accountFromId: number | null;

  @Field(() => Int, { nullable: true })
  accountToId: number | null;

  @Field()
  status: TransactionStatus;

  @Field()
  createdAt: Date;

  @Field()
  transactionType: TransactionType;

  @Field(() => [TransactionInfoDto])
  children: TransactionInfoDto[];
}

@InputType()
export class CreateDepositTransactionDto {
  @Field()
  amount: number;

  @Field(() => Int)
  userAccountId: number;
}

@InputType()
export class CreateChargeTransactionDto extends CreateDepositTransactionDto {}

@InputType()
export class CreateSendTransactionDto {
  @Field()
  amount: number;

  @Field(() => Int)
  fromAccountId: number;

  @Field(() => Int)
  toAccountId: number;
}
