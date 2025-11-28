import { promises as fs } from 'fs';
import { resolve } from 'path';

const DATA_FILE = resolve('server/data/employees.json');

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  position: string;
  department: string;
  salary: number;
  hireDate: string;
}

export const readEmployees = async (): Promise<Employee[]> => {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, return empty array
    return [];
  }
};

export const writeEmployees = async (employees: Employee[]): Promise<void> => {
  await fs.writeFile(DATA_FILE, JSON.stringify(employees, null, 2), 'utf-8');
};
