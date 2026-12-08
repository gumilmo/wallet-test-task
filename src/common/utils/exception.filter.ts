import { ExceptionFilter, Catch, HttpException, Logger } from "@nestjs/common";

@Catch(HttpException)
export class LoggingExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(LoggingExceptionFilter.name);
  catch(exception: HttpException) {
    this.logger.error(exception.message, exception.stack);
  }
}
