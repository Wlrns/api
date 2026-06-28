<template>
  <Layout>
    <div class="mb-6">
      <div class="flex items-center gap-2 text-green-500 text-sm font-medium mb-1">
        <span class="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
        POST /login
      </div>
      <h2 class="text-2xl font-bold text-gray-800">Login</h2>
      <p class="text-gray-400 text-sm mt-0.5">Autentikasi user dan dapatkan token</p>
    </div>

    <div class="max-w-md grid gap-5">
      <!-- Info akun -->
      <div class="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex gap-3">
        <span class="text-2xl mt-0.5">💡</span>
        <div>
          <p class="text-sm font-semibold text-amber-700 mb-1">Akun valid reqres</p>
          <p class="text-xs text-amber-600">Email: <code class="bg-amber-100 px-1 rounded">eve.holt@reqres.in</code></p>
          <p class="text-xs text-amber-600 mt-0.5">Password: <code class="bg-amber-100 px-1 rounded">cityslicka</code></p>
        </div>
      </div>

      <!-- Form card -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-600 mb-1.5">Email</label>
          <input v-model="form.email" type="email"
            class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition"
            placeholder="email@contoh.com" />
        </div>
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-600 mb-1.5">Password</label>
          <div class="relative">
            <input v-model="form.password" :type="showPass ? 'text' : 'password'"
              class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent transition pr-10"
              placeholder="password" />
            <button @click="showPass = !showPass"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 text-xs">
              {{ showPass ? '🙈' : '👁️' }}
            </button>
          </div>
        </div>
        <button @click="doLogin" :disabled="loading"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-sm font-semibold disabled:bg-blue-300 transition shadow-sm shadow-blue-200 flex items-center justify-center gap-2">
          <span v-if="loading">⏳ Memproses...</span>
          <span v-else>🔐 Login</span>
        </button>

        <!-- Success -->
        <div v-if="result.token" class="mt-5 bg-green-50 border border-green-100 rounded-xl p-4">
          <div class="flex items-center gap-2 mb-3">
            <span class="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">✓</span>
            <p class="text-sm font-semibold text-green-700">Login Berhasil!</p>
          </div>
          <p class="text-xs text-gray-400 mb-1.5">Token yang diterima:</p>
          <div class="bg-white border border-green-200 rounded-xl p-3">
            <p class="text-xs font-mono text-gray-600 break-all">{{ result.token }}</p>
          </div>
        </div>

        <!-- Error -->
        <div v-if="result.error" class="mt-5 bg-red-50 border border-red-100 rounded-xl p-4 flex items-center gap-3">
          <span class="text-xl">❌</span>
          <p class="text-sm text-red-600">{{ result.error }}</p>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script setup>
import { ref, reactive } from 'vue'
import Layout from '../components/Layout.vue'
import { reqres } from '../api/reqres.js'

const form = reactive({ email: 'eve.holt@reqres.in', password: 'cityslicka' })
const result = ref({})
const loading = ref(false)
const showPass = ref(false)

async function doLogin() {
  result.value = {}
  loading.value = true
  try {
    const data = await reqres.login(form.email, form.password)
    result.value = data
  } catch (e) {
    result.value = { error: 'Gagal terhubung ke API.' }
  } finally {
    loading.value = false
  }
}
</script>
