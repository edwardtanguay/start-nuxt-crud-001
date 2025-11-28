import { readEmployees, writeEmployees, type Employee } from '~~/server/utils/db';
import { v4 as uuidv4 } from 'uuid';

export default defineEventHandler(async (event) => {
  const body = await readBody<Omit<Employee, 'id'>>(event);
  
  // Basic validation
  if (!body.firstName || !body.lastName || !body.email) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing required fields',
    });
  }

  const employees = await readEmployees();
  
  const newEmployee: Employee = {
    id: uuidv4(),
    ...body,
  };

  employees.push(newEmployee);
  await writeEmployees(employees);

  return newEmployee;
});
