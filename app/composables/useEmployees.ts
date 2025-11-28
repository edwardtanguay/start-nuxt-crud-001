import type { Employee } from '~/types/employee';

export const useEmployees = () => {
  const employees = useState<Employee[]>('employees', () => []);
  const isLoading = useState<boolean>('isLoading', () => false);
  const error = useState<string | null>('error', () => null);

  const fetchEmployees = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const data = await $fetch<Employee[]>('/api/employees');
      employees.value = data;
    } catch (e: any) {
      error.value = e.message || 'Failed to fetch employees';
    } finally {
      isLoading.value = false;
    }
  };

  const addEmployee = async (employee: Omit<Employee, 'id'>) => {
    isLoading.value = true;
    error.value = null;
    try {
      const newEmployee = await $fetch<Employee>('/api/employees', {
        method: 'POST',
        body: employee,
      });
      employees.value.push(newEmployee);
      return newEmployee;
    } catch (e: any) {
      error.value = e.message || 'Failed to add employee';
      throw e;
    } finally {
      isLoading.value = false;
    }
  };

  const updateEmployee = async (employee: Employee) => {
    isLoading.value = true;
    error.value = null;
    try {
      const updatedEmployee = await $fetch<Employee>('/api/employees', {
        method: 'PUT',
        body: employee,
      });
      const index = employees.value.findIndex((e) => e.id === employee.id);
      if (index !== -1) {
        employees.value[index] = updatedEmployee;
      }
      return updatedEmployee;
    } catch (e: any) {
      error.value = e.message || 'Failed to update employee';
      throw e;
    } finally {
      isLoading.value = false;
    }
  };

  const deleteEmployee = async (id: string) => {
    isLoading.value = true;
    error.value = null;
    try {
      await $fetch('/api/employees', {
        method: 'DELETE',
        query: { id },
      });
      employees.value = employees.value.filter((e) => e.id !== id);
    } catch (e: any) {
      error.value = e.message || 'Failed to delete employee';
      throw e;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    employees,
    isLoading,
    error,
    fetchEmployees,
    addEmployee,
    updateEmployee,
    deleteEmployee,
  };
};
