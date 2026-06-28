<template>
  <Layout>
    <div class="mb-6">
      <div class="flex items-center gap-2 text-indigo-500 text-sm font-medium mb-1">
        <span class="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
        POST /register
      </div>
      <h2 class="text-2xl font-bold text-gray-800">Register</h2>
      <p class="text-gray-400 text-sm mt-0.5">Daftarkan user baru (email terdaftar reqres)</p>
    </div>

    <div class="max-w-md grid gap-5">
      <!-- Email list -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <p class="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <span class="w-5 h-5 bg-indigo-100 rounded-lg text-indigo-600 flex items-center justify-center text-xs">📋</span>
          Email valid reqres <span class="text-gray-300 font-normal text-xs">(klik untuk mengisi)</span>
        </p>
        <div class="grid grid-cols-2 gap-2">
          <button v-for="email in validEmails" :key="email" @click="form.email = email"
            class="text-left text-xs border rounded-xl px-3 py-2 transition-all"
            :class="form.email === email
              ? 'bg-indigo-50 border-indigo-300 text-indigo-600 font-medium'
              : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-indigo-300 hover:text-indigo-500'">
            {{ email }}
          </button>
        </div>
      </div>

      <!-- Form -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-600 mb-1.5">Email</label>
          <input v-model="form.email" type="email"
            class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent transition"
            placeholder="Pilih dari daftar di atas" />
        </div>
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-600 mb-1.5">Password</label>
          <div class="relative">
            <input v-model="form.password" :type="showPass ? 'text' : 'password'"
              class="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-transparent transition pr-10"
              placeholder="password apa saja" />
            <button @click="showPass = !showPass"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 text-xs">
              {{ showPass ? '🙈' : '👁️' }}
            </button>
          </div>
        </div>
        <button @click="doRegister" :disabled="loading"
          class="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl text-sm font-semibold disabled:bg-indigo-300 transition shadow-sm shadow-indigo-200 flex items-center justify-center gap-2">
          <span v-if="loading">⏳ Mendaftar...</span>
          <span v-else>📝 Register</span>
        </button>

        <!-- Success -->
        <div v-if="result.id" class="mt-5 bg-green-50 border border-green-100 rounded-xl p-4">
          <div class="flex items-center gap-2 mb-3">
            <span class="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">✓</span>
            <p class="text-sm font-semibold text-green-700">Registrasi Berhasil!</p>
          </div>
          <div class="grid grid-cols-2 gap-2 mb-3">
            <div class="bg-white border border-green-200 rounded-xl p-3 text-center">
              <p class="text-xs text-gray-400 mb-0.5">User ID</p>
              <p class="text-lg font-bold text-gray-800">{{ result.id }}</p>
            </div>
            <div class="bg-white border border-green-200 rounded-xl p-3 text-center">
              <p class="text-xs text-gray-400 mb-0.5">Status</p>
              <p class="text-sm font-bold text-green-600">Terdaftar ✓</p>
            </div>
          </div>
          <p class="text-xs text-gray-400 mb-1.5">Token:</p>
          <p class="text-xs font-mono text-gray-600 bg-white border border-green-200 rounded-xl p-3 break-all">{{ result.token }}</p>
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

const form = reactive({ email: '', password: '' })
const result = ref({})
const loading = ref(false)
const showPass = ref(false)

const validEmails = [
  'george.bluth@reqres.in',
  'janet.weaver@reqres.in',
  'emma.wong@reqres.in',
  'eve.holt@reqres.in',
  'charles.morris@reqres.in',
  'tracey.ramos@reqres.in',
]

async function doRegister() {
  result.value = {}
  loading.value = true
  try {
    const data = await reqres.register(form.email, form.password)
    result.value = data
  } catch (e) {
    result.value = { error: 'Gagal terhubung ke API.' }
  } finally {
    loading.value = false
  }
}
</script>
