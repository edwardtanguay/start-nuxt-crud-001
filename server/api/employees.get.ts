import { readEmployees } from '~~/server/utils/db';

export default defineEventHandler(async (event) => {
  const employees = await readEmployees();
  return employees;
});
