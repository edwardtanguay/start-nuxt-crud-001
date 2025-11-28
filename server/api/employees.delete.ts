import { readEmployees, writeEmployees } from '~~/server/utils/db';

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const id = query.id as string;

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing Employee ID',
    });
  }

  let employees = await readEmployees();
  const initialLength = employees.length;
  employees = employees.filter((e) => e.id !== id);

  if (employees.length === initialLength) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Employee not found',
    });
  }

  await writeEmployees(employees);

  return { success: true };
});
