<template>
  <Layout>
    <div class="mb-6">
      <div class="flex items-center gap-2 text-blue-500 text-sm font-medium mb-1">
        <span class="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
        GET /users/{id}
      </div>
      <h2 class="text-2xl font-bold text-gray-800">Detail User</h2>
      <p class="text-gray-400 text-sm mt-0.5">Cari data satu user berdasarkan ID</p>
    </div>

    <!-- Search bar -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 max-w-sm mb-6">
      <p class="text-sm text-gray-500 mb-3 font-medium">Masukkan User ID <span class="text-gray-300">(1 – 12)</span></p>
      <div class="flex gap-2">
        <input
          v-model.number="userId"
          type="number" min="1" max="12"
          class="border border-gray-200 rounded-xl px-4 py-2.5 text-sm flex-1 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent"
          placeholder="Contoh: 3"
          @keyup.enter="fetchUser"
        />
        <button @click="fetchUser" :disabled="loading"
          class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium disabled:bg-blue-300 transition-colors shadow-sm shadow-blue-200">
          {{ loading ? '⏳' : 'Cari' }}
        </button>
      </div>

      <!-- Quick pick -->
      <div class="mt-3">
        <p class="text-xs text-gray-300 mb-2">Pilih cepat:</p>
        <div class="flex flex-wrap gap-1.5">
          <button v-for="id in 12" :key="id" @click="() => { userId = id; fetchUser() }"
            class="w-7 h-7 rounded-lg text-xs border transition"
            :class="userId === id
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-gray-50 text-gray-400 border-gray-200 hover:border-blue-300 hover:text-blue-500'">
            {{ id }}
          </button>
        </div>
      </div>
    </div>

    <LoadingSpinner v-if="loading" />

    <!-- Error -->
    <div v-else-if="error"
      class="bg-red-50 border border-red-100 text-red-500 rounded-2xl px-5 py-4 text-sm max-w-sm flex items-center gap-3">
      <span class="text-2xl">😕</span>
      <span>{{ error }}</span>
    </div>

    <!-- User card -->
    <div v-else-if="user" class="max-w-md">
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <!-- Banner -->
        <div class="h-24 bg-gradient-to-r from-blue-500 to-indigo-500"></div>

        <!-- Profile -->
        <div class="px-6 pb-6">
          <div class="flex items-end justify-between -mt-10 mb-4">
            <img :src="user.avatar" :alt="user.first_name"
              class="w-20 h-20 rounded-2xl object-cover border-4 border-white shadow-md" />
            <span class="bg-green-50 text-green-600 border border-green-100 text-xs px-3 py-1 rounded-full font-medium mb-1">
              ✓ Active
            </span>
          </div>
          <h3 class="text-xl font-bold text-gray-800">{{ user.first_name }} {{ user.last_name }}</h3>
          <p class="text-gray-400 text-sm">{{ user.email }}</p>

          <!-- Info pills -->
          <div class="flex gap-2 mt-3">
            <span class="text-xs bg-blue-50 text-blue-600 border border-blue-100 px-3 py-1 rounded-full">ID {{ user.id }}</span>
            <span class="text-xs bg-gray-50 text-gray-500 border border-gray-100 px-3 py-1 rounded-full">reqres.in</span>
          </div>
        </div>

        <!-- JSON response -->
        <div class="border-t border-gray-100 px-6 py-4 bg-gray-50">
          <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Response JSON</p>
          <pre class="text-xs text-gray-600 font-mono leading-relaxed overflow-x-auto">{{ rawJson }}</pre>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script setup>
import { ref } from 'vue'
import Layout from '../components/Layout.vue'
import LoadingSpinner from '../components/LoadingSpinner.vue'
import { reqres } from '../api/reqres.js'

const userId = ref(1)
const user = ref(null)
const rawJson = ref('')
const loading = ref(false)
const error = ref('')

async function fetchUser() {
  error.value = ''
  user.value = null
  loading.value = true
  try {
    const data = await reqres.getUserById(userId.value)
    if (!data.data) {
      error.value = `User dengan ID ${userId.value} tidak ditemukan.`
    } else {
      user.value = data.data
      rawJson.value = JSON.stringify(data.data, null, 2)
    }
  } catch (e) {
    error.value = 'Gagal terhubung ke API. Periksa koneksi internet.'
  } finally {
    loading.value = false
  }
}
</script>
