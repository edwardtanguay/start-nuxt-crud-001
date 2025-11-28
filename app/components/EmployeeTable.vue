<script setup lang="ts">
import type { Employee } from '~/types/employee';
import { computed } from 'vue';

const props = defineProps<{
  employees: Employee[];
  sortField: keyof Employee;
  sortDirection: 'asc' | 'desc';
}>();

const emit = defineEmits<{
  (e: 'edit', employee: Employee): void;
  (e: 'delete', id: string): void;
  (e: 'sort', field: keyof Employee): void;
}>();

const headers: { key: keyof Employee; label: string }[] = [
  { key: 'firstName', label: 'First Name' },
  { key: 'lastName', label: 'Last Name' },
  { key: 'email', label: 'Email' },
  { key: 'position', label: 'Position' },
  { key: 'department', label: 'Department' },
  { key: 'salary', label: 'Salary' },
  { key: 'hireDate', label: 'Hire Date' },
];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
};

const formatDate = (value: string) => {
  return new Date(value).toLocaleDateString();
};
</script>

<template>
  <div>
    <!-- Desktop Table View -->
    <div class="hidden md:block overflow-x-auto shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
      <table class="min-w-full divide-y divide-gray-300">
        <thead class="bg-gray-50">
          <tr>
            <th 
              v-for="header in headers" 
              :key="header.key"
              scope="col" 
              class="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 cursor-pointer hover:bg-gray-100 sm:pl-6"
              @click="$emit('sort', header.key)"
            >
              <div class="group inline-flex">
                {{ header.label }}
                <span 
                  v-if="sortField === header.key"
                  class="ml-2 flex-none rounded text-gray-400 group-hover:visible group-focus:visible"
                >
                  {{ sortDirection === 'asc' ? '↑' : '↓' }}
                </span>
              </div>
            </th>
            <th scope="col" class="relative py-3.5 pl-3 pr-4 sm:pr-6">
              <span class="sr-only">Edit</span>
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200 bg-white">
          <tr v-for="employee in employees" :key="employee.id">
            <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">{{ employee.firstName }}</td>
            <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm text-gray-500">{{ employee.lastName }}</td>
            <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm text-gray-500">{{ employee.email }}</td>
            <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm text-gray-500">{{ employee.position }}</td>
            <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm text-gray-500">{{ employee.department }}</td>
            <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm text-gray-500">{{ formatCurrency(employee.salary) }}</td>
            <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm text-gray-500">{{ formatDate(employee.hireDate) }}</td>
            <td class="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
              <button @click="$emit('edit', employee)" class="text-blue-600 hover:text-blue-900 mr-4">Edit</button>
              <button @click="$emit('delete', employee.id)" class="text-red-600 hover:text-red-900">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Mobile Card View -->
    <div class="md:hidden space-y-4">
      <div v-for="employee in employees" :key="employee.id" class="bg-white shadow overflow-hidden rounded-lg border border-gray-200">
        <div class="px-4 py-5 sm:px-6 flex justify-between items-center bg-gray-50">
          <div>
            <h3 class="text-lg leading-6 font-medium text-gray-900">{{ employee.firstName }} {{ employee.lastName }}</h3>
            <p class="mt-1 max-w-2xl text-sm text-gray-500">{{ employee.position }}</p>
          </div>
          <div class="flex space-x-2">
             <button @click="$emit('edit', employee)" class="text-blue-600 hover:text-blue-900 text-sm font-medium">Edit</button>
             <button @click="$emit('delete', employee.id)" class="text-red-600 hover:text-red-900 text-sm font-medium">Delete</button>
          </div>
        </div>
        <div class="border-t border-gray-200 px-4 py-5 sm:p-0">
          <dl class="sm:divide-y sm:divide-gray-200">
            <div class="py-2 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt class="text-sm font-medium text-gray-500">Email</dt>
              <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{{ employee.email }}</dd>
            </div>
            <div class="py-2 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt class="text-sm font-medium text-gray-500">Department</dt>
              <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{{ employee.department }}</dd>
            </div>
            <div class="py-2 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt class="text-sm font-medium text-gray-500">Salary</dt>
              <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{{ formatCurrency(employee.salary) }}</dd>
            </div>
            <div class="py-2 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
              <dt class="text-sm font-medium text-gray-500">Hire Date</dt>
              <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{{ formatDate(employee.hireDate) }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </div>
</template>
