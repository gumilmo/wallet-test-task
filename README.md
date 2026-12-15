# Wallet

## Task
Реализуйте для GraphQL API запрос на подсчёт баланса в виде:

```graphql
query {
  user(name: "Alice") {
    name
    accounts {
      currency
      balance
      available
      transactions { amount createdAt }
    }
    monthlyStats {
      month
      income
      expense
      count
    }
  }
}
```
Реализуйте для GraphQL API мутации на:
- пополнение счёта;
- списание средств;
- перевод средств.

Требования:
- использование ИИ не допускается;
- выполненное задание должно быть production-ready и запускаться командой make up или docker compose up;
- одновременно должны работать сразу две реплики приложения;
- выполните запрос Query.user для пользователей Alice, Bob и Charlie и сохраните результат выполнения в README.md;
- обоснуйте свои решения в файле DECISIONS.md.

## Result

**Alice**
```json
{
  "data": {
    "user": {
      "id": 1,
      "name": "Alice",
      "accounts": [
        {
          "id": 101,
          "currency": "USD",
          "balance": 6473.01,
          "transactions": [
            {
              "amount": "200.00",
              "createdAt": "2026-04-01T12:00:00.000Z"
            },
            {
              "amount": "500.00",
              "createdAt": "2026-03-20T12:00:00.000Z"
            },
            {
              "amount": "2500.10",
              "createdAt": "2026-03-12T09:00:00.000Z"
            },
            {
              "amount": "1000.00",
              "createdAt": "2026-03-10T10:00:00.000Z"
            },
            {
              "amount": "100.00",
              "createdAt": "2026-02-28T22:00:00.000Z"
            },
            {
              "amount": "75.25",
              "createdAt": "2026-02-15T10:00:00.000Z"
            },
            {
              "amount": "49.99",
              "createdAt": "2026-02-03T11:00:00.000Z"
            },
            {
              "amount": "0.30",
              "createdAt": "2026-02-01T00:00:00.000Z"
            },
            {
              "amount": "50.00",
              "createdAt": "2026-01-25T11:00:00.000Z"
            },
            {
              "amount": "2500.10",
              "createdAt": "2026-01-15T09:00:00.000Z"
            },
            {
              "amount": "0.20",
              "createdAt": "2026-01-02T10:05:00.000Z"
            },
            {
              "amount": "0.10",
              "createdAt": "2026-01-02T10:00:00.000Z"
            },
            {
              "amount": "2500.10",
              "createdAt": "2025-12-15T09:00:00.000Z"
            },
            {
              "amount": "9.97",
              "createdAt": "2026-12-01T08:00:00.000Z"
            },
            {
              "amount": "25.00",
              "createdAt": "2026-03-08T10:00:00.000Z"
            },
            {
              "amount": "64.50",
              "createdAt": "2026-03-07T10:00:00.000Z"
            },
            {
              "amount": "80.00",
              "createdAt": "2026-03-06T10:00:00.000Z"
            },
            {
              "amount": "300.00",
              "createdAt": "2026-03-05T10:00:00.000Z"
            },
            {
              "amount": "1100.00",
              "createdAt": "2026-02-20T12:00:00.000Z"
            },
            {
              "amount": "33.33",
              "createdAt": "2026-02-12T10:00:00.000Z"
            },
            {
              "amount": "33.33",
              "createdAt": "2026-02-11T10:00:00.000Z"
            },
            {
              "amount": "33.33",
              "createdAt": "2026-02-10T10:00:00.000Z"
            },
            {
              "amount": "12.34",
              "createdAt": "2026-02-01T04:30:00.000Z"
            },
            {
              "amount": "20.00",
              "createdAt": "2026-01-31T23:59:59.999Z"
            },
            {
              "amount": "199.99",
              "createdAt": "2026-01-20T14:00:00.000Z"
            },
            {
              "amount": "1000.00",
              "createdAt": "2026-01-10T12:00:00.000Z"
            },
            {
              "amount": "45.67",
              "createdAt": "2026-01-06T03:00:00.000Z"
            },
            {
              "amount": "45.67",
              "createdAt": "2026-01-05T18:00:00.000Z"
            }
          ]
        },
        {
          "id": 102,
          "currency": "USD",
          "balance": 301.23,
          "transactions": [
            {
              "amount": "1.23",
              "createdAt": "2026-02-01T00:00:01.000Z"
            },
            {
              "amount": "1000.00",
              "createdAt": "2026-01-10T12:00:00.000Z"
            },
            {
              "amount": "200.00",
              "createdAt": "2026-04-01T12:00:00.000Z"
            },
            {
              "amount": "500.00",
              "createdAt": "2026-03-20T12:00:00.000Z"
            }
          ]
        },
        {
          "id": 103,
          "currency": "EUR",
          "balance": 972.62,
          "transactions": [
            {
              "amount": "0.70",
              "createdAt": "2026-03-25T10:00:00.000Z"
            },
            {
              "amount": "19.99",
              "createdAt": "2026-03-03T10:00:00.000Z"
            },
            {
              "amount": "1012.00",
              "createdAt": "2026-02-20T12:00:00.000Z"
            },
            {
              "amount": "0.10",
              "createdAt": "2026-03-26T10:00:00.000Z"
            },
            {
              "amount": "19.99",
              "createdAt": "2026-02-24T10:00:00.000Z"
            },
            {
              "amount": "19.99",
              "createdAt": "2026-02-23T10:00:00.000Z"
            },
            {
              "amount": "19.99",
              "createdAt": "2026-02-22T10:00:00.000Z"
            }
          ]
        },
        {
          "id": 104,
          "currency": "GBP",
          "balance": 0,
          "transactions": []
        }
      ],
      "monthlyStats": [
        {
          "month": "2026-12-01",
          "income": "0.00",
          "expense": "9.97",
          "count": 1
        },
        {
          "month": "2026-04-01",
          "income": "0.00",
          "expense": "200.00",
          "count": 1
        },
        {
          "month": "2026-04-01",
          "income": "0.00",
          "expense": "500.00",
          "count": 1
        },
        {
          "month": "2026-04-01",
          "income": "200.00",
          "expense": "0.00",
          "count": 1
        },
        {
          "month": "2026-03-01",
          "income": "0.00",
          "expense": "500.00",
          "count": 1
        },
        {
          "month": "2026-03-01",
          "income": "20.69",
          "expense": "0.10",
          "count": 3
        },
        {
          "month": "2026-03-01",
          "income": "4000.10",
          "expense": "494.50",
          "count": 8
        },
        {
          "month": "2026-02-01",
          "income": "1.23",
          "expense": "0.00",
          "count": 1
        },
        {
          "month": "2026-02-01",
          "income": "225.54",
          "expense": "1362.33",
          "count": 10
        },
        {
          "month": "2026-02-01",
          "income": "1012.00",
          "expense": "59.97",
          "count": 4
        },
        {
          "month": "2026-01-01",
          "income": "2550.40",
          "expense": "1311.33",
          "count": 9
        },
        {
          "month": "2026-01-01",
          "income": "1000.00",
          "expense": "0.00",
          "count": 1
        },
        {
          "month": "2025-12-01",
          "income": "2500.10",
          "expense": "0.00",
          "count": 1
        }
      ]
    }
  }
}
```

**Bob**
```json
{
  "data": {
    "user": {
      "id": 2,
      "name": "Bob",
      "accounts": [
        {
          "id": 201,
          "currency": "USD",
          "balance": 560.57,
          "transactions": [
            {
              "amount": "400.00",
              "createdAt": "2026-04-05T10:00:00.000Z"
            },
            {
              "amount": "10.00",
              "createdAt": "2026-03-19T10:00:00.000Z"
            },
            {
              "amount": "125.00",
              "createdAt": "2026-02-02T10:00:00.000Z"
            },
            {
              "amount": "1800.00",
              "createdAt": "2026-01-15T09:00:00.000Z"
            },
            {
              "amount": "400.00",
              "createdAt": "2026-04-20T10:00:00.000Z"
            },
            {
              "amount": "60.00",
              "createdAt": "2026-03-18T10:00:00.000Z"
            },
            {
              "amount": "0.10",
              "createdAt": "2026-03-17T10:00:00.000Z"
            },
            {
              "amount": "0.10",
              "createdAt": "2026-03-16T10:00:00.000Z"
            },
            {
              "amount": "0.10",
              "createdAt": "2026-03-15T10:00:00.000Z"
            },
            {
              "amount": "400.00",
              "createdAt": "2026-03-10T10:00:00.000Z"
            },
            {
              "amount": "88.88",
              "createdAt": "2026-03-01T07:59:59.999Z"
            },
            {
              "amount": "500.00",
              "createdAt": "2026-02-18T12:00:00.000Z"
            },
            {
              "amount": "75.25",
              "createdAt": "2026-02-15T10:00:00.000Z"
            },
            {
              "amount": "250.00",
              "createdAt": "2026-01-20T10:00:00.000Z"
            }
          ]
        },
        {
          "id": 202,
          "currency": "EUR",
          "balance": 309.4,
          "transactions": [
            {
              "amount": "0.10",
              "createdAt": "2026-03-26T10:00:00.000Z"
            },
            {
              "amount": "50.00",
              "createdAt": "2026-03-01T10:00:00.000Z"
            },
            {
              "amount": "460.00",
              "createdAt": "2026-02-18T12:00:00.000Z"
            },
            {
              "amount": "0.70",
              "createdAt": "2026-03-25T10:00:00.000Z"
            },
            {
              "amount": "200.00",
              "createdAt": "2026-02-19T10:00:00.000Z"
            }
          ]
        },
        {
          "id": 203,
          "currency": "EUR",
          "balance": 116.67,
          "transactions": [
            {
              "amount": "200.00",
              "createdAt": "2026-02-19T10:00:00.000Z"
            },
            {
              "amount": "33.33",
              "createdAt": "2026-03-02T10:00:00.000Z"
            },
            {
              "amount": "50.00",
              "createdAt": "2026-03-01T10:00:00.000Z"
            }
          ]
        }
      ],
      "monthlyStats": [
        {
          "month": "2026-04-01",
          "income": "400.00",
          "expense": "400.00",
          "count": 2
        },
        {
          "month": "2026-03-01",
          "income": "10.00",
          "expense": "549.18",
          "count": 7
        },
        {
          "month": "2026-03-01",
          "income": "50.10",
          "expense": "0.70",
          "count": 3
        },
        {
          "month": "2026-03-01",
          "income": "100.00",
          "expense": "83.33",
          "count": 3
        },
        {
          "month": "2026-02-01",
          "income": "460.00",
          "expense": "200.00",
          "count": 2
        },
        {
          "month": "2026-02-01",
          "income": "200.00",
          "expense": "0.00",
          "count": 1
        },
        {
          "month": "2026-02-01",
          "income": "275.00",
          "expense": "575.25",
          "count": 4
        },
        {
          "month": "2026-01-01",
          "income": "1800.00",
          "expense": "250.00",
          "count": 2
        }
      ]
    }
  }
}
```

**Charlie**
```json
{
  "data": {
    "user": {
      "id": 3,
      "name": "Charlie",
      "accounts": [
        {
          "id": 301,
          "currency": "USD",
          "balance": 927.23,
          "transactions": [
            {
              "amount": "120.00",
              "createdAt": "2026-03-02T10:00:00.000Z"
            },
            {
              "amount": "250.00",
              "createdAt": "2026-01-20T10:00:00.000Z"
            },
            {
              "amount": "1000.00",
              "createdAt": "2026-01-01T01:00:00.000Z"
            },
            {
              "amount": "120.00",
              "createdAt": "2026-02-06T10:00:00.000Z"
            },
            {
              "amount": "120.00",
              "createdAt": "2026-02-05T10:00:00.000Z"
            },
            {
              "amount": "125.00",
              "createdAt": "2026-02-02T10:00:00.000Z"
            },
            {
              "amount": "77.77",
              "createdAt": "2026-01-22T10:00:00.000Z"
            }
          ]
        },
        {
          "id": 302,
          "currency": "GBP",
          "balance": 300,
          "transactions": [
            {
              "amount": "300.00",
              "createdAt": "2026-03-04T10:00:00.000Z"
            }
          ]
        }
      ],
      "monthlyStats": [
        {
          "month": "2026-03-01",
          "income": "600.00",
          "expense": "0.00",
          "count": 2
        },
        {
          "month": "2026-03-01",
          "income": "120.00",
          "expense": "5000.00",
          "count": 2
        },
        {
          "month": "2026-02-01",
          "income": "0.00",
          "expense": "365.00",
          "count": 3
        },
        {
          "month": "2026-01-01",
          "income": "1250.00",
          "expense": "77.77",
          "count": 3
        }
      ]
    }
  }
}
```

## Deployment

To deploy this project run

```bash
  docker compose -f ./deploy/docker-compose.yml up -d --build
```

## Run local

```
npm i
npm run migrations:run:dev
npm run start:dev
```

## Overview

### ru
Небольшая реализация проекта по работе с палтежами. DDD + CQRS + Outbox для создания, чтения, обработки транзакций. Дополнительная информация и обсуждение в [DECISIONS.md](DECISIONS.md)
### en
Small implementation of transactions process service with DDD + CQRS + Outbox for creating, reading and processing transations. Additional info in [DECISIONS.md](DECISIONS.md)

## API 
 
### Rest

Healthcheck method

**GET** `/internal/health`

**Response** 
```
{
  "ok": boolean,
  "time": String,
  "hostName": string
}
```
---
### GraphQL

#### Queries

**Get user by name**
```
user (
    filter: { name: String }
  ) {
  id,
  name,
  accounts { 
    id, 
    currency,
    balance,
    transactions { amount, createdAt }
  },
  monthlyStats {
    month
    income
    expense
    count
  }
}
```
Result:
```
"user": {
  "id": Number,
  "name": String,
  "accounts": [
    {
      "id": Number,
      "currency": String,
      "balance": Number,
      "transactions": [
        {
          "amount": Number,
          "createdAt": String
          }
      ]
    }
  ],
  "monthlyStats": [
    {
      "month": String,
      "income": Number,
      "expense": Number
      "count": Number
    }
  ]
}
```

**Get users list**
```
users { 
  items { id, name }, 
  totalCount
},
```
Result:
```
"items": [
  {
    "id": Number,
    "name": String
  },
]
```
**Get transaction by id**
```
  transaction (
    id: Number
  ) {
    id,
    amount,
    accountFromId,
    accountToId,
    status,
    createdAt,
    transactionType,
    children {
      id,
      amount,
      accountFromId,
      accountToId,
      status,
      createdAt,
      transactionType
    }
  }
```
Result:
```
"transaction": {
  "id": Number,
  "amount": Number,
  "accountFromId": Number,
  "accountToId": Number,
  "status": String,
  "createdAt": String,
  "transactionType": String,
  "children": [
    {
      "id": Number,
      "amount": Number,
      "accountFromId": Number,
      "accountToId": Number,
      "status": String,
      "createdAt": String,
      "transactionType": String
    },
  ]
}
```

#### Mutation

**Deposit money to balance**

```deposit(createDeposit: { amount: 300, userAccountId: 101 })```

Result: ```Same as transaction query```

**Charge money from balance**

```charge(createCharge: { amount: 300, userAccountId: 101 })```

Result: ```Same as transaction query```

**Send money from one balance to another**

```send(createSend: { amount: 300, fromAccountId: 101, toAccountId: 201 })```

Result: ```Same as transaction query```
