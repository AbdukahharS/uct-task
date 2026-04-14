import type { User } from '../types/user'
import { v4 as uuidv4 } from 'uuid'

const firstNames = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Henry', 'Ivy', 'Jack', 'Kate', 'Leo', 'Mia', 'Noah', 'Olivia', 'Paul', 'Quinn', 'Rose', 'Sam', 'Tina', 'Uma', 'Victor', 'Wendy', 'Xander', 'Yara', 'Zane', 'Anna', 'Brian', 'Clara', 'David']
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Anderson', 'Taylor', 'Thomas', 'Moore', 'Jackson', 'Martin', 'Lee', 'Thompson', 'White', 'Harris', 'Clark', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott', 'Green']

const positions: ('front-end' | 'back-end' | 'full-stack')[] = ['front-end', 'back-end', 'full-stack']

function randomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function generateUsers(count: number): User[] {
  const users: User[] = []
  for (let i = 0; i < count; i++) {
    const firstName = randomElement(firstNames)
    const lastName = randomElement(lastNames)
    users.push({
      id: uuidv4(),
      name: `${firstName} ${lastName}`,
      age: Math.floor(Math.random() * 99) + 1,
      info: {
        position: randomElement(positions),
        isActive: Math.random() > 0.3
      }
    })
  }
  return users
}

export const users = generateUsers(40)
