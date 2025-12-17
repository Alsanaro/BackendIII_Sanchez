import { faker } from "@faker-js/faker";
import bcrypt from "bcrypt";

export const generateMockUsers = (quantity = 50) => {
  const users = [];

  for (let i = 0; i < quantity; i++) {
    const passwordHash = bcrypt.hashSync("coder123", 10);

    users.push({
      _id: faker.database.mongodbObjectId(),
      first_name: faker.person.firstName(),
      last_name: faker.person.lastName(),
      email: faker.internet.email(),
      password: passwordHash,
      role: faker.helpers.arrayElement(["user", "admin"]),
      pets: []
    });
  }

  return users;
};
