import dotenv from 'dotenv';
dotenv.config(); // Add this line FIRST!
import { prisma } from "../config/db.js";
import bcrypt from 'bcryptjs';
import { generateToken } from '../utils/generateToken.js';

const register = async (req, res) => {
      try{
            console.log('1. Register function started');
            console.log('2. Prisma instance:', prisma ? 'exists' : 'undefined');
            console.log('3. Request body:', req.body);
            
            const { name, email, password } = req.body;

            if (!name || !email || !password) {
                  return res.status(400).json({ message: "Name, email, and password are required" });
            }
            
            console.log('4. Checking for existing user...');
            // Check if the user already exists
            const existingUser = await prisma.user.findUnique({
                  where: { email }
            });
            console.log('5. Existing user check completed:', existingUser);
            
            if (existingUser) {
                  return res.status(409).json({ message: "User with this email already exists" });
            }

            console.log('6. Hashing password...');
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            console.log('7. Password hashed');

            console.log('8. Creating user...');
            const user = await prisma.user.create({
                  data: {
                        name,
                        email,
                        password: hashedPassword
                  }
            });
            console.log('9. User created:', user.id);

            const token = generateToken(user.id, res)
            
            res.status(201).json({ message: "User registered successfully", user, token});
      } catch (error) {
            console.error('Error registering user - FULL ERROR:', error);
            console.error('Error message:', error.message);
            console.error('Error stack:', error.stack);
            res.status(500).json({ 
                  message: "Internal server error",
                  error: error.message,
                  type: error.constructor.name
            });
      }
}

const login = async (req, res) => {
      try {
            const { email, password} = req.body

            if ( !email || !password ) {
                  return res.status.json({
                        message: "Email and Password are required"
                  })
            }

            const existingUser = await prisma.user.findUnique({
                  where: { email }
            });

            if ( !existingUser ) {
                  return res.status(401).json({ message: "Invalid email or password" });
            }

            const isPasswordValid = await bcrypt.compare(password, user.password)

            if ( !isPasswordValid ) {
                  return res.status(401).json({
                        message: "Invalid email or password"
                  })
            }

            //generate jwt token
            const token = generateToken(user.id, res)

            res.status(200).json({
                  message: "Login Successful",
                  data: {
                        user: {
                              id: user.id,
                              email: email
                        },
                        token,
                  }
            })

      } catch ( error ) {
            console.error('Error registering user - FULL ERROR:', error);
            res.status(500).json({
                  message: "Internal Server Error",
                  error: error.message
            })
      }
}

const logout = async (req, res) => {
      res.cookie("jwt", "" , {
            httpOnly: true,
            expires: new Date(0)
      })
      res.status(200).json({
            status: "success",
            message: "Logout Succesful"
      })
}
export { register, login, logout };