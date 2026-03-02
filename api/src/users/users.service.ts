import { Injectable } from '@nestjs/common';

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  createdAt: Date;
}

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: '1',
      email: 'admin@example.com',
      password: '$2b$10$rQZ8K8Y8Y8Y8Y8Y8Y8Y8YO8Y8Y8Y8Y8Y8Y8Y8Y8Y8Y8Y8Y8Y8Y8',
      name: 'Admin User',
      createdAt: new Date(),
    },
  ];
  private nextId = 2;

  findByEmail(email: string): User | null {
    return this.users.find((u) => u.email === email) || null;
  }

  findById(id: string): User | null {
    return this.users.find((u) => u.id === id) || null;
  }

  getAll(): User[] {
    return this.users;
  }

  create(data: { email: string; password: string; name: string }): User {
    const user: User = {
      id: String(this.nextId++),
      email: data.email,
      password: data.password,
      name: data.name,
      createdAt: new Date(),
    };
    this.users.push(user);
    return user;
  }
}
