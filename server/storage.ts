import { type User, type InsertUser, type Bug, type InsertBug } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllBugs(): Promise<Bug[]>;
  getBug(id: string): Promise<Bug | undefined>;
  createBug(bug: InsertBug): Promise<Bug>;
  updateBug(id: string, bug: Partial<InsertBug>): Promise<Bug | undefined>;
  deleteBug(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private bugs: Map<string, Bug>;
  private bugCounter: number;

  constructor() {
    this.users = new Map();
    this.bugs = new Map();
    this.bugCounter = 1;
    
    this.seedBugs();
  }

  private seedBugs() {
    const sampleBugs: InsertBug[] = [
      {
        title: 'Login button not responding on mobile',
        description: 'Users report that the login button does not respond when tapped on iOS devices',
        status: 'open',
        responsiblePerson: 'John Doe',
        date: new Date('2024-11-05'),
      },
      {
        title: 'Memory leak in dashboard',
        description: 'Dashboard page causes browser to slow down after 10 minutes of use',
        status: 'in-progress',
        responsiblePerson: 'Sarah Smith',
        date: new Date('2024-11-04'),
      },
      {
        title: 'Login button not responding on mobile',
        description: 'Duplicate of BUG-001',
        status: 'fixed',
        responsiblePerson: 'Mike Johnson',
        date: new Date('2024-11-03'),
      },
      {
        title: 'Export to CSV fails with large datasets',
        description: 'When exporting more than 1000 rows, the CSV export hangs',
        status: '',
        responsiblePerson: '',
        date: new Date('2024-11-02'),
      },
      {
        title: 'Dark mode toggle not persisting',
        description: 'User preference for dark mode is not saved after page reload',
        status: 'fixed',
        responsiblePerson: 'Sarah Smith',
        date: new Date('2024-11-01'),
      },
      {
        title: 'API timeout on reports endpoint',
        description: 'Reports page times out when loading data for last month',
        status: 'verified',
        responsiblePerson: 'John Doe',
        date: new Date('2024-10-30'),
      },
      {
        title: 'Search functionality returns wrong results',
        description: 'Search bar returns unrelated items when searching for specific terms',
        status: 'closed',
        responsiblePerson: 'Mike Johnson',
        date: new Date('2024-10-28'),
      },
    ];

    sampleBugs.forEach(bug => {
      this.createBug(bug);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllBugs(): Promise<Bug[]> {
    return Array.from(this.bugs.values()).sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async getBug(id: string): Promise<Bug | undefined> {
    return this.bugs.get(id);
  }

  async createBug(insertBug: InsertBug): Promise<Bug> {
    const id = `BUG-${String(this.bugCounter++).padStart(3, '0')}`;
    const bug: Bug = {
      ...insertBug,
      date: insertBug.date || new Date(),
      id,
      createdAt: new Date(),
    };
    this.bugs.set(id, bug);
    return bug;
  }

  async updateBug(id: string, updates: Partial<InsertBug>): Promise<Bug | undefined> {
    const bug = this.bugs.get(id);
    if (!bug) return undefined;

    const updatedBug: Bug = {
      ...bug,
      ...updates,
    };
    this.bugs.set(id, updatedBug);
    return updatedBug;
  }

  async deleteBug(id: string): Promise<boolean> {
    return this.bugs.delete(id);
  }
}

export const storage = new MemStorage();
