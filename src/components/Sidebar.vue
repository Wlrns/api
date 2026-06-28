<template>
  <aside class="bg-white w-full md:w-56 min-h-screen border-r border-gray-100 flex flex-col">
    <div class="p-4 flex-1">
      <p class="text-xs font-semibold text-gray-300 uppercase tracking-widest mb-3 px-2">Menu</p>
      <nav class="space-y-0.5">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-all group"
          active-class="bg-blue-50 text-blue-600 font-medium shadow-sm"
        >
          <span class="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-50 group-hover:bg-blue-100 text-base transition-colors">
            {{ item.icon }}
          </span>
          {{ item.label }}
        </RouterLink>
      </nav>
    </div>

    <div class="p-4 border-t border-gray-100">
      <div class="bg-blue-50 rounded-xl p-3 text-center">
        <p class="text-xs text-blue-400 mb-0.5">Base URL</p>
        <p class="text-xs font-mono text-blue-600 font-medium break-all">reqres.in/api</p>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { RouterLink } from 'vue-router'

const navItems = [
  { to: '/',         icon: '🏠', label: 'Home'        },
  { to: '/users',    icon: '👥', label: 'Daftar User' },
  { to: '/user',     icon: '👤', label: 'Detail User' },
  { to: '/login',    icon: '🔐', label: 'Login'       },
  { to: '/register', icon: '📝', label: 'Register'    },
]
</script>
