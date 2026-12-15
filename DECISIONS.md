# Decisions

- [ru](#ru)
- [en](#en)

## ru

Не смотря на то, что, директория .claude, была вероломно мной удалена в первые пять минут (хотя там было много крайне полезной информации), для удобства и завершения тестового задания, решил начать его как проект. 

Для этого необходимо установить требования (помимо указанных в README), сроки, результат

**Требования**: 
 - Считаем, что баланс, на который переведены деньги account_to,
 - Cчитаем, что баланс, с которого списаны деньги account_from
 - Статистика не в реальном времени, а обновляется раз в минуту

**Сроки**:
 - Суммарно на реализацию 12 часов
 - Максимально потратить 5 дней

**Результат**:
  - Реализовать приложение, соответствующие заданию из [README.md](README.md)
  - В противном случае, отправить, получившиеся наработки 

Использую DDD как ядро архитектуры приложения + CQRS для работы со слоем приложения через gql запросы. Добавлен Redis для кеширования. Bullmq для асинхронной обработки транзакций. Считаю, такой подход позволит более эффектно и быстро написать приложение, либо феерический опозориться. Так или наче, проект реализует, все поставленные в задаче требования. И я считаю, не нужно бояться своих собственных технических решений.

### Money type

Chosen: **`amount` is `Float` / `DOUBLE PRECISION`.**

В БД использую numeric, т.к. стандартная и правильная практика. Касательно работы с финансами, округление крайне важно, не стоит допускать неточности, которые могут привести к некорректным рассчетам.

### Primary keys and seed data

Chosen: **`SERIAL` ids.**

Из за insert'а с указанным id, sequence не обновился, обновил счетчик при работе с бд после прототипирования сервиса, добавив его в первую миграцию.

Долго думал стоит ли делать миграцию по изменению типа на uuid, решил отказаться т.к. в рамках очень небольшого проекта использовать serial - норм. А цель была, завершить проект за очень короткий срок. 

### Balance and available

Chosen: **Income minus Outcome**

По "требованиям" установленным выше, баланс считается по формуле `Поступившие - Исходящие`.
Данные по финансам берем из статистики (поля income, outcome), и получаем массив всех денежных средств относящихся к счету пользователя. Считаем их по формуле

```js
  // Часть логики преобразования
  outcominAmount: a.outcoming.map((x) => Number(x.amount.toFixed(2))),
  incomingAmount: a.incoming.map((x) => Number(x.amount.toFixed(2))),
  ...
  // Считаем баланс по формуле выше
   balance:
    x.incomingAmount.reduce((a, c) => a + c, 0) -
    x.outcominAmount.reduce((a, c) => a + c, 0),
```

Полностью реализацию можно посмотреть в **src/application/modules/account.service.ts**

### Monthly stats

Chosen: **Materialized view**

Для агрегации данных по платежам решил выбрать materialized view. 
Ключевая часть запроса по подсчету входящих/исходящих платежей исходя из требований в Overview

```
sum(
  CASE
    WHEN ((account_info.account_id = t.account_to) OR (t.account_from IS NULL)) THEN t.amount
    ELSE (0)::numeric
  END) AS income,
sum(
  CASE
    WHEN ((account_info.account_id = t.account_from) OR (t.account_to IS NULL)) THEN t.amount
    ELSE (0)::numeric
  END) AS expense,
```

Опять же, по "требованиям" выше, статистика не в реальном времени, для небольшого сервиса (до нескольких млн строк) подойдет хорошо. Плюс имеем гибкую возможность обновления через cron, в зависимости от реальных потребностей - формировать ли ее для пользователя раз в день, неделю, месяц.

Вью можно посмотреть в миграции **create_statistics**

### Mutations and concurrency

Chosen: **BullMQ + Outbox**

Зачастую операции оплаты/списания/перевода взаимодействуют с другими микросервисами. Я решил, что транзакцию, правильней вынести в отдельный сервис обработки (по крону каждые 5 секунд берем 50 записей из новой таблицы transactions_queue). Каждой реплике присваиваю уникальный id, который учитываем при вставке транзакции в БД. Обработчик, фильтрует записи из очереди по статусу(INQUEUE) и id реплики.

В качестве обработчика, использовал BullMQ. Удобная бибилиотека, рекомендуемая документацией Nest для подобных кейсов.

Все это позволит нам реализовать логику ретраев, безопасной обработки ошибок, разделить слой обработки транзакции от результата запроса.

Время 5 секунд должно быть изменено в зависимости от нагрузки и скорости желаемого результата. В целом, тема для обсуждения

### Nested data in GraphQL

Chosen: **@ResolveField**

Доступ ко вложенности был реализован через Resolve field. Добавлено кэширование результатов для accounts, т.к. операция тяжелая. Сброс кэша происходит при добавлению транзакции.

Пример запросов на получение данных пользователя
```ts
  @Throttle({ short: { limit: 2, ttl: 1000 } })
  @Query(() => PagedUserInfoDto)
  async users(): Promise<PagedUserInfoDto> {
    return await this.queryBus.execute(new GetUsersQuery());
  }

  @Throttle({ short: { limit: 3, ttl: 1000 } })
  @Query(() => UserInfoDto)
  async user(@Args("filter") filter: GetUserInfoDto): Promise<UserInfoDto | null> {
    return await this.queryBus.execute(new GetUserQuery(filter.name));
  }
  
  @ResolveField(() => AccountDto)
  async accounts(@Parent() user: UserInfoDto): Promise<AccountDto[]> {
    return await this.queryBus.execute(new GetAccountsQuery(user.id));
  }

  @ResolveField(() => StatisticsDto)
  async monthlyStats(@Parent() user: UserInfoDto): Promise<StatisticsDto[]> {
    return await this.queryBus.execute(new GetMonthStatisticsQuery(user.id));
  }
```

### Database initialization

Chosen: **another migration service in compose**

Сделал в композе отдельный сервис по запуску миграций. Запускает миграции и завершает работу. Указал сервис приложения зависимым от него, чтобы гарантировать запуск приложения только при успехе миграций.

Cтараюсь не запускать миграции в докерфайле вместе с запуском основого проекта, хотя призма дает это делать безопасно. Считаю, что миграции отдельный этап деплоя проекта, и запускать их одной командой вместе с приложением, не очень хорошо.

В то же самое время, бывает крайне полезно и удобно запускать миграции в рантайме. Возможно, обсудим это на интервью.

### Dockerfile

Chosen: **Multistage dockerfile**

Стандартно разбил докерфайл на стейджы. Проект маленький, никаких сложностей не возникло. Оптимизировал кэширование по слоям - указаывая чаще изменяемые команды ближе к концу файла. Плюс мультистейдж сборка, очень хороша для запуска миграций через отдельный сервис. 

### Template conventions

Chosen: **Not used followed by task conditions**

### What I delegated

Chosen: **Not used followed by task conditions**

___
## en

### Money type

Chosen: **`amount` is `Float` / `DOUBLE PRECISION`.**

I use numeric as money type in database because it's the standard practice for financial data. Rounding is critical when working with money, and we must avoid precision errors that could make incorrect calculations.

### Primary keys and seed data

Chosen: **`SERIAL` ids.**

Because I inserted records with explicit id, the sequence wasn't updated. I fixed it in the first migration.

I considered changing the ID type to uuid but decided to keep SERIAL. It's fine for a small project, and the main goal was to finish quickly.

### Balance and available

Chosen: **Income minus Outcome**

The balance is calculated using the formula: `income - outcome`.

Financial data is retrieved from the statistics (using the `income` and `outcome` fields) to obtain an array of all funds associated with a user's account. These are then calculated using the formula:

```js
  // Часть логики преобразования
  outcominAmount: a.outcoming.map((x) => Number(x.amount.toFixed(2))),
  incomingAmount: a.incoming.map((x) => Number(x.amount.toFixed(2))),
  ...
  // Считаем баланс по формуле выше
   balance:
    x.incomingAmount.reduce((a, c) => a + c, 0) -
    x.outcominAmount.reduce((a, c) => a + c, 0),
```

### Monthly stats

Chosen: **Materialized view**

I decided to use a materialized view for aggregating payment data.
Example of calculation of income and outcome data for balance.

```
sum(
  CASE
    WHEN ((account_info.account_id = t.account_to) OR (t.account_from IS NULL)) THEN t.amount
    ELSE (0)::numeric
  END) AS income,
sum(
  CASE
    WHEN ((account_info.account_id = t.account_from) OR (t.account_to IS NULL)) THEN t.amount
    ELSE (0)::numeric
  END) AS expense,
```

### Mutations and concurrency

Chosen: **BullMQ + Outbox**

I decided to move transaction processing to a separate service. Every 5 seconds, it picks 50 records from transactions_queue.

Each replica has an unique id, used to filter queued transactions by status (INQUEUE) and replica id.
I used BullMQ, a convenient library recommended by NestJS for this kind of proccessing.
This approach supports retries, safe error handling, and separates transaction processing from the API response.

The 5-second interval can be adjusted dependes on load and performance requirements

### Nested data in GraphQL

Chosen: **@ResolveField**

Nested data access was implemented using a Resolve field. Added caching for accounts because the operation is expensive. The cache is cleared when a new transaction is added.

Queries Examples
```ts
  @Throttle({ short: { limit: 2, ttl: 1000 } })
  @Query(() => PagedUserInfoDto)
  async users(): Promise<PagedUserInfoDto> {
    return await this.queryBus.execute(new GetUsersQuery());
  }

  @Throttle({ short: { limit: 3, ttl: 1000 } })
  @Query(() => UserInfoDto)
  async user(@Args("filter") filter: GetUserInfoDto): Promise<UserInfoDto | null> {
    return await this.queryBus.execute(new GetUserQuery(filter.name));
  }
  
  @ResolveField(() => AccountDto)
  async accounts(@Parent() user: UserInfoDto): Promise<AccountDto[]> {
    return await this.queryBus.execute(new GetAccountsQuery(user.id));
  }

  @ResolveField(() => StatisticsDto)
  async monthlyStats(@Parent() user: UserInfoDto): Promise<StatisticsDto[]> {
    return await this.queryBus.execute(new GetMonthStatisticsQuery(user.id));
  }
```

### Database initialization

Chosen: **another migration service in compose**

Created a separate Docker Compose service for migrations. The app starts only if migrations succeed.
I prefer keeping migrations as a separate deployment step rather than running them with the app.
However, runtime migrations can also be useful. We can discuss this during the interview.

### Dockerfile

Chosen: **Multistage dockerfile**

I split the Dockerfile into stages. I optimized layer caching by moving frequently changed commands closer to the end of the file. I also used a multi-stage build, which is great for running migrations through a separate service. 

### Template conventions

Chosen: **Not used followed by task conditions**

### What I delegated

Chosen: **Not used followed by task conditions**
