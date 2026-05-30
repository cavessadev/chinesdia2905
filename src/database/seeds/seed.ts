import { AppDataSource } from "../data-source";
import { User } from "../../entities/User";

async function runSeeds() {
  try {
    await AppDataSource.initialize();
    console.log("Data Source has been initialized for seeding!");

    const userRepository = AppDataSource.getRepository(User);

    const users = [
      {
        name: "João Silva",
        email: "joao@example.com",
        age: 25,
      },
      {
        name: "Maria Oliveira",
        email: "maria@example.com",
        age: 30,
      },
      {
        name: "Carlos Santos",
        email: "carlos@example.com",
        age: 22,
      },
    ];

    for (const userData of users) {
      const userExists = await userRepository.findOneBy({ email: userData.email });
      if (!userExists) {
        const user = userRepository.create(userData);
        await userRepository.save(user);
        console.log(`User ${userData.name} created!`);
      } else {
        console.log(`User ${userData.name} already exists!`);
      }
    }

    console.log("Seeding finished successfully!");
  } catch (error) {
    console.error("Error during seeding:", error);
  } finally {
    await AppDataSource.destroy();
  }
}

runSeeds();
