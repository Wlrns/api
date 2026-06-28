<template>
  <Layout>
    <!-- Page header -->
    <div class="mb-6 flex items-center justify-between">
      <div>
        <div class="flex items-center gap-2 text-blue-500 text-sm font-medium mb-1">
          <span class="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
          GET /users
        </div>
        <h2 class="text-2xl font-bold text-gray-800">Daftar User</h2>
        <p class="text-gray-400 text-sm mt-0.5" v-if="!loading">
          Menampilkan {{ users.length }} dari {{ totalUsers }} user
        </p>
      </div>
      <code class="text-xs bg-blue-50 text-blue-600 border border-blue-100 px-3 py-1.5 rounded-xl font-mono">
        page {{ currentPage }} / {{ totalPages }}
      </code>
    </div>

    <LoadingSpinner v-if="loading" />

    <template v-else>
      <!-- User grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div v-for="user in users" :key="user.id"
          class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-blue-200 transition-all group cursor-pointer">
          <div class="flex items-start justify-between mb-4">
            <img :src="user.avatar" :alt="user.first_name"
              class="w-14 h-14 rounded-2xl object-cover shadow-sm group-hover:scale-105 transition-transform" />
            <span class="text-xs bg-blue-50 text-blue-500 border border-blue-100 px-2.5 py-1 rounded-full font-medium">
              #{{ user.id }}
            </span>
          </div>
          <p class="font-semibold text-gray-800 text-sm">{{ user.first_name }} {{ user.last_name }}</p>
          <p class="text-gray-400 text-xs mt-0.5 truncate">{{ user.email }}</p>
          <div class="mt-3 pt-3 border-t border-gray-50 flex items-center gap-1">
            <span class="w-2 h-2 bg-green-400 rounded-full"></span>
            <span class="text-xs text-gray-300">Active</span>
          </div>
        </div>
      </div>

      <!-- Pagination -->
      <div class="flex items-center justify-center gap-2">
        <button @click="changePage(currentPage - 1)" :disabled="currentPage === 1"
          class="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-200 text-gray-400 hover:border-blue-400 hover:text-blue-600 disabled:opacity-30 disabled:cursor-not-allowed transition">
          ←
        </button>
        <button v-for="p in totalPages" :key="p" @click="changePage(p)"
          class="w-9 h-9 rounded-xl text-sm font-medium border transition"
          :class="p === currentPage
            ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-200'
            : 'bg-white text-gray-500 border-gray-200 hover:border-blue-400 hover:text-blue-600'">
          {{ p }}
        </button>
        <button @click="changePage(currentPage + 1)" :disabled="currentPage === totalPages"
          class="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-200 text-gray-400 hover:border-blue-400 hover:text-blue-600 disabled:opacity-30 disabled:cursor-not-allowed transition">
          →
        </button>
      </div>
    </template>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Layout from '../components/Layout.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'
import { reqres } from '../api/reqres.js'

const users = ref([])
const currentPage = ref(1)
const totalPages = ref(1)
const totalUsers = ref(0)
const loading = ref(false)

async function fetchUsers(page) {
  loading.value = true
  try {
    const data = await reqres.getUsers(page)
    users.value = data.data
    totalPages.value = data.total_pages
    totalUsers.value = data.total
    currentPage.value = page
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

function changePage(page) {
  if (page < 1 || page > totalPages.value) return
  fetchUsers(page)
}

onMounted(() => fetchUsers(1))
</script>
