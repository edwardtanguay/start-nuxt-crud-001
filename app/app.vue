<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import type { Employee } from '~/types/employee';
import EmployeeTable from '~/components/EmployeeTable.vue';
import EmployeeModal from '~/components/EmployeeModal.vue';

const { employees, fetchEmployees, addEmployee, updateEmployee, deleteEmployee, isLoading, error } = useEmployees();

const searchQuery = ref('');
const sortField = ref<keyof Employee>('lastName');
const sortDirection = ref<'asc' | 'desc'>('asc');
const isModalOpen = ref(false);
const currentEmployee = ref<Employee | null>(null);

onMounted(() => {
  fetchEmployees();
});

const filteredEmployees = computed(() => {
  let result = [...employees.value];

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter((e) =>
      Object.values(e).some((val) => String(val).toLowerCase().includes(query))
    );
  }

  result.sort((a, b) => {
    const aVal = a[sortField.value];
    const bVal = b[sortField.value];

    if (aVal < bVal) return sortDirection.value === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDirection.value === 'asc' ? 1 : -1;
    return 0;
  });

  return result;
});

const handleSort = (field: keyof Employee) => {
  if (sortField.value === field) {
    sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc';
  } else {
    sortField.value = field;
    sortDirection.value = 'asc';
  }
};

const openAddModal = () => {
  currentEmployee.value = null;
  isModalOpen.value = true;
};

const openEditModal = (employee: Employee) => {
  currentEmployee.value = employee;
  isModalOpen.value = true;
};

const handleSave = async (employeeData: Employee | Omit<Employee, 'id'>) => {
  try {
    if ('id' in employeeData && employeeData.id) {
      await updateEmployee(employeeData as Employee);
    } else {
      await addEmployee(employeeData);
    }
    isModalOpen.value = false;
  } catch (e) {
    console.error(e);
    // Error is handled in composable and exposed via error ref
  }
};

const handleDelete = async (id: string) => {
  if (confirm('Are you sure you want to delete this employee?')) {
    await deleteEmployee(id);
  }
};
</script>

<template>
  <div class="min-h-screen bg-gray-100 font-sans text-gray-900">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="sm:flex sm:items-center">
        <div class="sm:flex-auto">
          <h1 class="text-3xl font-semibold text-gray-900">Employees</h1>
          <p class="mt-2 text-sm text-gray-700">A list of all the employees in your account including their name, title, email and role.</p>
        </div>
        <div class="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <button 
            @click="openAddModal"
            type="button" 
            class="inline-flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:w-auto"
          >
            Add Employee
          </button>
        </div>
      </div>

      <div class="mt-8 flex flex-col sm:flex-row gap-4">
        <div class="relative flex-grow">
          <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <svg class="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clip-rule="evenodd" />
            </svg>
          </div>
          <input 
            v-model="searchQuery"
            type="text" 
            class="block w-full rounded-md border-gray-300 pl-10 focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border shadow-sm" 
            placeholder="Search employees..." 
          />
        </div>
      </div>

      <div class="mt-8">
        <div v-if="isLoading" class="text-center py-10">
          <p class="text-gray-500">Loading...</p>
        </div>
        <div v-else-if="error" class="text-center py-10 text-red-600">
          {{ error }}
        </div>
        <EmployeeTable 
          v-else
          :employees="filteredEmployees" 
          :sort-field="sortField" 
          :sort-direction="sortDirection"
          @edit="openEditModal"
          @delete="handleDelete"
          @sort="handleSort"
        />
      </div>
    </div>

    <EmployeeModal 
      :is-open="isModalOpen" 
      :employee="currentEmployee"
      @close="isModalOpen = false"
      @save="handleSave"
    />
  </div>
</template>
