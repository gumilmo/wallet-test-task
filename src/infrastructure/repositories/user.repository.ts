import { Injectable, Logger } from "@nestjs/common";
import { PrismaService } from "../../infrastructure/prisma/prisma.service.js";
import { UserModel } from "../../domain/generated/prisma/models.js";
import { IUsersRepository } from "../../domain/repositories/users-repository.interface.js";

@Injectable()
export class UsersRepository implements IUsersRepository<UserModel> {
  constructor(private readonly prisma: PrismaService) {}

  private readonly logger = new Logger(UsersRepository.name);

  async getUsers(): Promise<UserModel[]> {
    try {
      const result = await this.prisma.user.findMany();

      return result;
    } catch (e) {
      this.logger.error(
        `Get users list failed: ${e instanceof Error ? e.message : String(e)}`,
      );

      throw new Error("Error occured while trying to get users from db");
    }
  }

  async getUserByName(name: string): Promise<UserModel | null> {
    try {
      const result = await this.prisma.user.findFirst({ where: { name } });

      return result;
    } catch (e) {
      this.logger.error(
        `Get user by name failed: ${e instanceof Error ? e.message : String(e)}`,
      );

      throw new Error(
        `Error occured while trying to get user: ${name} from db`,
      );
    }
  }

  async countUsers(): Promise<number> {
    try {
      return await this.prisma.user.count();
    } catch (e) {
      this.logger.error(
        `Count users failed: ${e instanceof Error ? e.message : String(e)}`,
      );

      throw new Error("Unable to count users");
    }
  }
}
