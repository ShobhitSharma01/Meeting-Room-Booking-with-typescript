import { AppDataSource } from "../data-source";
import { EmployeeEntity } from "../Entities/Employee";
import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, position, email, password } = req.body;

    if (!name || !position || !email || !password) {
      res.status(400).json({ message: "Fill all the fields" });
      return;
    }

    const employeeRepo = AppDataSource.getRepository(EmployeeEntity);

    const alreadyExists = await employeeRepo.findOne({ where: { email } });
    if (alreadyExists) {
      res.status(400).json({ message: "User already exists" });
      return;
    }

    
    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = employeeRepo.create({
      name,
      position,
      email,
      password: hashPassword,
    });

    await employeeRepo.save(newUser);

    res.status(201).json({ message: "User registered successfully" });
  } catch (error: any) {
    res.status(500).json({ message: "Error registering user", error: error.message });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: "Fill all the fields" });
      return;
    }

    const employeeRepo = AppDataSource.getRepository(EmployeeEntity);

    //  if user exists
    const user = await employeeRepo.findOne({ where: { email } });
    if (!user) {
      res.status(401).json({ message: "Invalid credentials" });
      return;
    }

    // compare 
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(401).json({ message: "Invalid credentials" });
      return;
    }
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      employee: { id: user.id, email: user.email },
    });
  } catch (error: any) {
    res.status(500).json({ message: "Error logging in", error: error.message });
  }
};
