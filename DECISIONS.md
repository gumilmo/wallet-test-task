Задание:

Реализуйте для GraphQL API запрос на подсчёт баланса в виде:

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


# Decisions

Why this project is built the way it is, in the owner's own words. Each
`<!-- OWNER: ... -->` block is for you to replace with your answer.

## Money type

Chosen: `amount` is `Float` / `DOUBLE PRECISION`.

<!-- OWNER: which type you store and return amounts as, and why; what the
README output would look like with the other option -->

## Primary keys and seed data

Chosen: `SERIAL` ids.

<!-- OWNER: what happens on the first insert after the seed, and how you
handled it -->

## Balance and available

Chosen: _not decided yet_

<!-- OWNER: which transactions count towards balance and towards available
(statuses, holds, parent_id), with an example from the data -->

## Monthly stats

Chosen: _not decided yet_

<!-- OWNER: how months are cut (time zone), what counts as income and
expense (own-account transfers, refunds, chargebacks), and what you do about
accounts in different currencies -->

## Mutations and concurrency

Chosen: _not decided yet_

<!-- OWNER: what stops two concurrent withdrawals or transfers from
overdrawing an account when the app runs in two replicas -->

## Nested data in GraphQL

Chosen: _not decided yet_

<!-- OWNER: how user -> accounts -> transactions / monthlyStats are loaded,
and what queries hit the database for the README query (without
transactions) -->

## Database initialization

Chosen: _not decided yet_

<!-- OWNER: how and where migrations run, what happens when two replicas
start at the same time, and how you would make them run exactly once -->

## Dockerfile

Chosen: _not decided yet_

<!-- OWNER: what ends up in the final image and why; its size and start
time -->

## Template conventions

Chosen: _not decided yet_


<!-- OWNER: which conventions from .claude/skills you kept, changed or
removed, and why -->

## What I delegated

Chosen: _not decided yet_

<!-- OWNER: what you wrote or decided yourself, what you delegated to a
tool, and how you checked the result -->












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
              "amount": 200,
              "createdAt": "2026-04-01T12:00:00.000Z"
            },
            {
              "amount": 500,
              "createdAt": "2026-03-20T12:00:00.000Z"
            },
            {
              "amount": 2500.1,
              "createdAt": "2026-03-12T09:00:00.000Z"
            },
            {
              "amount": 1000,
              "createdAt": "2026-03-10T10:00:00.000Z"
            },
            {
              "amount": 100,
              "createdAt": "2026-02-28T22:00:00.000Z"
            },
            {
              "amount": 75.25,
              "createdAt": "2026-02-15T10:00:00.000Z"
            },
            {
              "amount": 49.99,
              "createdAt": "2026-02-03T11:00:00.000Z"
            },
            {
              "amount": 0.3,
              "createdAt": "2026-02-01T00:00:00.000Z"
            },
            {
              "amount": 50,
              "createdAt": "2026-01-25T11:00:00.000Z"
            },
            {
              "amount": 2500.1,
              "createdAt": "2026-01-15T09:00:00.000Z"
            },
            {
              "amount": 0.2,
              "createdAt": "2026-01-02T10:05:00.000Z"
            },
            {
              "amount": 0.1,
              "createdAt": "2026-01-02T10:00:00.000Z"
            },
            {
              "amount": 2500.1,
              "createdAt": "2025-12-15T09:00:00.000Z"
            },
            {
              "amount": 9.97,
              "createdAt": "2026-12-01T08:00:00.000Z"
            },
            {
              "amount": 25,
              "createdAt": "2026-03-08T10:00:00.000Z"
            },
            {
              "amount": 64.5,
              "createdAt": "2026-03-07T10:00:00.000Z"
            },
            {
              "amount": 80,
              "createdAt": "2026-03-06T10:00:00.000Z"
            },
            {
              "amount": 300,
              "createdAt": "2026-03-05T10:00:00.000Z"
            },
            {
              "amount": 1100,
              "createdAt": "2026-02-20T12:00:00.000Z"
            },
            {
              "amount": 33.33,
              "createdAt": "2026-02-12T10:00:00.000Z"
            },
            {
              "amount": 33.33,
              "createdAt": "2026-02-11T10:00:00.000Z"
            },
            {
              "amount": 33.33,
              "createdAt": "2026-02-10T10:00:00.000Z"
            },
            {
              "amount": 12.34,
              "createdAt": "2026-02-01T04:30:00.000Z"
            },
            {
              "amount": 20,
              "createdAt": "2026-01-31T23:59:59.999Z"
            },
            {
              "amount": 199.99,
              "createdAt": "2026-01-20T14:00:00.000Z"
            },
            {
              "amount": 1000,
              "createdAt": "2026-01-10T12:00:00.000Z"
            },
            {
              "amount": 45.67,
              "createdAt": "2026-01-06T03:00:00.000Z"
            },
            {
              "amount": 45.67,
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
              "amount": 1.23,
              "createdAt": "2026-02-01T00:00:01.000Z"
            },
            {
              "amount": 1000,
              "createdAt": "2026-01-10T12:00:00.000Z"
            },
            {
              "amount": 200,
              "createdAt": "2026-04-01T12:00:00.000Z"
            },
            {
              "amount": 500,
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
              "amount": 0.7,
              "createdAt": "2026-03-25T10:00:00.000Z"
            },
            {
              "amount": 19.99,
              "createdAt": "2026-03-03T10:00:00.000Z"
            },
            {
              "amount": 1012,
              "createdAt": "2026-02-20T12:00:00.000Z"
            },
            {
              "amount": 0.1,
              "createdAt": "2026-03-26T10:00:00.000Z"
            },
            {
              "amount": 19.99,
              "createdAt": "2026-02-24T10:00:00.000Z"
            },
            {
              "amount": 19.99,
              "createdAt": "2026-02-23T10:00:00.000Z"
            },
            {
              "amount": 19.99,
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
          "income": 0,
          "expense": 9.97,
          "count": 1
        },
        {
          "month": "2026-04-01",
          "income": 0,
          "expense": 500,
          "count": 1
        },
        {
          "month": "2026-04-01",
          "income": 0,
          "expense": 200,
          "count": 1
        },
        {
          "month": "2026-04-01",
          "income": 200,
          "expense": 0,
          "count": 1
        },
        {
          "month": "2026-03-01",
          "income": 4000.1,
          "expense": 494.5,
          "count": 8
        },
        {
          "month": "2026-03-01",
          "income": 0,
          "expense": 500,
          "count": 1
        },
        {
          "month": "2026-03-01",
          "income": 20.69,
          "expense": 0.1,
          "count": 3
        },
        {
          "month": "2026-02-01",
          "income": 1012,
          "expense": 59.97,
          "count": 4
        },
        {
          "month": "2026-02-01",
          "income": 225.54,
          "expense": 1362.33,
          "count": 10
        },
        {
          "month": "2026-02-01",
          "income": 1.23,
          "expense": 0,
          "count": 1
        },
        {
          "month": "2026-01-01",
          "income": 1000,
          "expense": 0,
          "count": 1
        },
        {
          "month": "2026-01-01",
          "income": 2550.4,
          "expense": 1311.33,
          "count": 9
        },
        {
          "month": "2025-12-01",
          "income": 2500.1,
          "expense": 0,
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
              "amount": 400,
              "createdAt": "2026-04-05T10:00:00.000Z"
            },
            {
              "amount": 10,
              "createdAt": "2026-03-19T10:00:00.000Z"
            },
            {
              "amount": 125,
              "createdAt": "2026-02-02T10:00:00.000Z"
            },
            {
              "amount": 1800,
              "createdAt": "2026-01-15T09:00:00.000Z"
            },
            {
              "amount": 400,
              "createdAt": "2026-04-20T10:00:00.000Z"
            },
            {
              "amount": 60,
              "createdAt": "2026-03-18T10:00:00.000Z"
            },
            {
              "amount": 0.1,
              "createdAt": "2026-03-17T10:00:00.000Z"
            },
            {
              "amount": 0.1,
              "createdAt": "2026-03-16T10:00:00.000Z"
            },
            {
              "amount": 0.1,
              "createdAt": "2026-03-15T10:00:00.000Z"
            },
            {
              "amount": 400,
              "createdAt": "2026-03-10T10:00:00.000Z"
            },
            {
              "amount": 88.88,
              "createdAt": "2026-03-01T07:59:59.999Z"
            },
            {
              "amount": 500,
              "createdAt": "2026-02-18T12:00:00.000Z"
            },
            {
              "amount": 75.25,
              "createdAt": "2026-02-15T10:00:00.000Z"
            },
            {
              "amount": 250,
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
              "amount": 0.1,
              "createdAt": "2026-03-26T10:00:00.000Z"
            },
            {
              "amount": 50,
              "createdAt": "2026-03-01T10:00:00.000Z"
            },
            {
              "amount": 460,
              "createdAt": "2026-02-18T12:00:00.000Z"
            },
            {
              "amount": 0.7,
              "createdAt": "2026-03-25T10:00:00.000Z"
            },
            {
              "amount": 200,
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
              "amount": 200,
              "createdAt": "2026-02-19T10:00:00.000Z"
            },
            {
              "amount": 33.33,
              "createdAt": "2026-03-02T10:00:00.000Z"
            },
            {
              "amount": 50,
              "createdAt": "2026-03-01T10:00:00.000Z"
            }
          ]
        }
      ],
      "monthlyStats": [
        {
          "month": "2026-04-01",
          "income": 400,
          "expense": 400,
          "count": 2
        },
        {
          "month": "2026-03-01",
          "income": 10,
          "expense": 549.18,
          "count": 7
        },
        {
          "month": "2026-03-01",
          "income": 50.1,
          "expense": 0.7,
          "count": 3
        },
        {
          "month": "2026-03-01",
          "income": 100,
          "expense": 83.33,
          "count": 3
        },
        {
          "month": "2026-02-01",
          "income": 460,
          "expense": 200,
          "count": 2
        },
        {
          "month": "2026-02-01",
          "income": 200,
          "expense": 0,
          "count": 1
        },
        {
          "month": "2026-02-01",
          "income": 275,
          "expense": 575.25,
          "count": 4
        },
        {
          "month": "2026-01-01",
          "income": 1800,
          "expense": 250,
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
              "amount": 120,
              "createdAt": "2026-03-02T10:00:00.000Z"
            },
            {
              "amount": 250,
              "createdAt": "2026-01-20T10:00:00.000Z"
            },
            {
              "amount": 1000,
              "createdAt": "2026-01-01T01:00:00.000Z"
            },
            {
              "amount": 120,
              "createdAt": "2026-02-06T10:00:00.000Z"
            },
            {
              "amount": 120,
              "createdAt": "2026-02-05T10:00:00.000Z"
            },
            {
              "amount": 125,
              "createdAt": "2026-02-02T10:00:00.000Z"
            },
            {
              "amount": 77.77,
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
              "amount": 300,
              "createdAt": "2026-03-04T10:00:00.000Z"
            }
          ]
        }
      ],
      "monthlyStats": [
        {
          "month": "2026-03-01",
          "income": 600,
          "expense": 0,
          "count": 2
        },
        {
          "month": "2026-03-01",
          "income": 120,
          "expense": 5000,
          "count": 2
        },
        {
          "month": "2026-02-01",
          "income": 0,
          "expense": 365,
          "count": 3
        },
        {
          "month": "2026-01-01",
          "income": 1250,
          "expense": 77.77,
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
Небольшая реализация проекта по работе с палтежными транзакциями
DECISIONS
