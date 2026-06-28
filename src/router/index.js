import { createRouter, createWebHistory } from 'vue-router'
import Home       from '../views/Home.vue'
import Users      from '../views/Users.vue'
import UserDetail from '../views/UserDetail.vue'
import Login      from '../views/Login.vue'
import Register   from '../views/Register.vue'

const routes = [
  { path: '/',         component: Home       },
  { path: '/users',    component: Users      },
  { path: '/user',     component: UserDetail },
  { path: '/login',    component: Login      },
  { path: '/register', component: Register   },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
