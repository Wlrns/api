<template>
  <Layout>
    <!-- Page header -->
    <div class="mb-8">
      <div
        class="flex items-center gap-2 text-blue-500 text-sm font-medium mb-2"
      >
        <span class="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
        Dashboard
      </div>
      <h2 class="text-2xl font-bold text-gray-800">Selamat Datang 👋</h2>
    </div>

    <!-- Stat cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col gap-3 hover:shadow-md transition-shadow"
      >
        <div
          class="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
          :class="stat.bg"
        >
          {{ stat.icon }}
        </div>
        <div>
          <p class="text-2xl font-bold text-gray-800">{{ stat.value }}</p>
          <p class="text-xs text-gray-400 mt-0.5">{{ stat.label }}</p>
        </div>
      </div>
    </div>

    <!-- Endpoint list -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
      <h3 class="font-semibold text-gray-700 mb-4 flex items-center gap-2">
        <span
          class="w-6 h-6 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center text-xs"
          >⚡</span
        >
        Endpoint yang Digunakan
      </h3>
      <div class="space-y-3">
        <div
          v-for="ep in endpoints"
          :key="ep.path"
          class="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-blue-50 transition-colors group"
        >
          <span
            class="text-xs font-bold px-2.5 py-1 rounded-lg min-w-[46px] text-center"
            :class="
              ep.method === 'GET'
                ? 'bg-blue-100 text-blue-700'
                : 'bg-green-100 text-green-700'
            "
          >
            {{ ep.method }}
          </span>
          <code
            class="text-xs font-mono text-gray-500 bg-white border border-gray-200 px-2 py-1 rounded-lg group-hover:border-blue-200 transition-colors"
          >
            {{ ep.path }}
          </code>
          <span class="text-xs text-gray-400 ml-auto">{{ ep.desc }}</span>
        </div>
      </div>
    </div>

    <!-- Quick nav -->
    <div class="grid grid-cols-2 gap-3">
      <RouterLink
        v-for="nav in quickNav"
        :key="nav.to"
        :to="nav.to"
        class="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-3 hover:border-blue-200 hover:shadow-md transition-all group"
      >
        <span
          class="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
          :class="nav.bg"
        >
          {{ nav.icon }}
        </span>
        <div>
          <p
            class="text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors"
          >
            {{ nav.label }}
          </p>
          <p class="text-xs text-gray-400">{{ nav.desc }}</p>
        </div>
        <span
          class="ml-auto text-gray-300 group-hover:text-blue-400 transition-colors"
          >→</span
        >
      </RouterLink>
    </div>
  </Layout>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { RouterLink } from "vue-router";
import Layout from "../components/Layout.vue";
import { reqres } from "../api/reqres.js";

const stats = ref([
  { icon: "👥", label: "Total User", value: "—", bg: "bg-blue-50" },
  { icon: "📄", label: "Total Halaman", value: "—", bg: "bg-indigo-50" },
  { icon: "⚡", label: "Endpoint Aktif", value: "4", bg: "bg-green-50" },
  { icon: "🔒", label: "Auth Method", value: "Token", bg: "bg-amber-50" },
]);

const endpoints = [
  { method: "GET", path: "/users?page=1", desc: "Daftar semua user" },
  { method: "GET", path: "/users/{id}", desc: "Detail user by ID" },
  { method: "POST", path: "/login", desc: "Autentikasi user" },
  { method: "POST", path: "/register", desc: "Daftarkan user baru" },
];

const quickNav = [
  {
    to: "/users",
    icon: "👥",
    label: "Daftar User",
    desc: "GET /users",
    bg: "bg-blue-50",
  },
  {
    to: "/user",
    icon: "👤",
    label: "Detail User",
    desc: "GET /users/{id}",
    bg: "bg-indigo-50",
  },
  {
    to: "/login",
    icon: "🔐",
    label: "Login",
    desc: "POST /login",
    bg: "bg-green-50",
  },
  {
    to: "/register",
    icon: "📝",
    label: "Register",
    desc: "POST /register",
    bg: "bg-amber-50",
  },
];

onMounted(async () => {
  try {
    const data = await reqres.getUsers(1);
    stats.value[0].value = String(data.total ?? "—");
    stats.value[1].value = String(data.total_pages ?? "—");
  } catch (e) {}
});
</script>
