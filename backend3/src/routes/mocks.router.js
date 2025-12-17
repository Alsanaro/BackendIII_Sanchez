import { Router } from "express";
import { generateMockUsers } from "../utils/mockingUsers.js";
import { faker } from "@faker-js/faker";
import User from "../models/User.js";
import Pet from "../models/Pet.js";

const router = Router();

const generateMockPets = (quantity = 10) => {
  const pets = [];

  for (let i = 0; i < quantity; i++) {
    pets.push({
      name: faker.animal.petName(),
      species: faker.helpers.arrayElement(["dog", "cat", "bird"]),
      age: faker.number.int({ min: 1, max: 15 })
    });
  }

  return pets;
};

router.post("/generateData", async (req, res) => {
  try {
    const { users = 0, pets = 0 } = req.body;

    if (users === 0 && pets === 0) {
      return res.status(400).json({
        status: "error",
        message: "Debe enviarse users o pets"
      });
    }

    let insertedUsers = [];
    let insertedPets = [];

    if (users > 0) {
      const mockUsers = generateMockUsers(users);
      insertedUsers = await User.insertMany(mockUsers);
    }

    if (pets > 0) {
      const mockPets = generateMockPets(pets);
      insertedPets = await Pet.insertMany(mockPets);
    }

    res.json({
      status: "success",
      usersInserted: insertedUsers.length,
      petsInserted: insertedPets.length
    });
  } catch (error) {
    console.error("❌ Error generateData:", error);
    res.status(500).json({
      status: "error",
      message: "Error generando datos"
    });
  }
});

export default router;


