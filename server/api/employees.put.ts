import { readEmployees, writeEmployees, type Employee } from '~~/server/utils/db';

export default defineEventHandler(async (event) => {
  const body = await readBody<Employee>(event);

  if (!body.id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing Employee ID',
    });
  }

  const employees = await readEmployees();
  const index = employees.findIndex((e) => e.id === body.id);

  if (index === -1) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Employee not found',
    });
  }

  employees[index] = { ...employees[index], ...body };
  await writeEmployees(employees);

  return employees[index];
});
