import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { ROUTE_NAMES } from '../constants';

const routes = [
  {
    path: '/',
    name: ROUTE_NAMES.LANDING,
    component: () => import('../views/Landing.vue'),
  },
  {
    path: '/login',
    name: ROUTE_NAMES.LOGIN,
    component: () => import('../views/Login.vue'),
    meta: { guest: true }
  },
  {
    path: '/register',
    name: ROUTE_NAMES.REGISTER,
    component: () => import('../views/Register.vue'),
    meta: { guest: true }
  },
  {
    path: '/how-it-works',
    name: ROUTE_NAMES.HOW_IT_WORKS,
    component: () => import('../views/HowItWorks.vue'),
  },
  {
    path: '/pricing',
    name: ROUTE_NAMES.PRICING,
    component: () => import('../views/PricingDetail.vue'),
  },
  {
    path: '/features',
    name: ROUTE_NAMES.FEATURES,
    component: () => import('../views/FeaturesDetail.vue'),
  },
  {
    path: '/ai-localization',
    name: ROUTE_NAMES.AI_LOCALIZATION,
    component: () => import('../views/AiLocalization.vue'),
  },
  {
    path: '/docs',
    name: ROUTE_NAMES.GUIDE,
    component: () => import('../views/Guide.vue'),
  },
  {
    path: '/privacy',
    name: ROUTE_NAMES.PRIVACY,
    component: () => import('../views/PrivacyPolicy.vue'),
  },
  {
    path: '/terms',
    name: ROUTE_NAMES.TERMS,
    component: () => import('../views/TermsOfService.vue'),
  },
  {
    path: '/cookie-policy',
    name: ROUTE_NAMES.COOKIE_POLICY,
    component: () => import('../views/CookiePolicy.vue'),
  },
  {
    path: '/security',
    name: ROUTE_NAMES.SECURITY,
    component: () => import('../views/SecurityPolicy.vue'),
  },
  {
    path: '/compare/:target',
    name: ROUTE_NAMES.COMPARE,
    component: () => import('../views/Compare.vue'),
  },
  {
    path: '/api-reference',
    name: ROUTE_NAMES.API_REFERENCE,
    component: () => import('../views/ApiReference.vue'),
  },
  {
    path: '/cli-tool',
    name: ROUTE_NAMES.CLI_TOOL,
    component: () => import('../views/CliTool.vue'),
  },
  // Protected Dashboard Routes (using DashboardLayout)
  {
    path: '/',
    component: () => import('../layouts/DashboardLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: 'dashboard',
        name: ROUTE_NAMES.DASHBOARD,
        component: () => import('../views/Dashboard.vue'),
      },
      {
        path: 'project/:id',
        name: ROUTE_NAMES.PROJECT_DETAIL,
        component: () => import('../views/ProjectDetail.vue'),
      },
      {
        path: 'admin/logs',
        name: ROUTE_NAMES.ADMIN_LOGS,
        component: () => import('../views/AdminLogs.vue'),
        meta: { requiresAdmin: true }
      },
    ]
  },
  // Public/Optional Routes (using DashboardLayout)
  {
    path: '/',
    component: () => import('../layouts/DashboardLayout.vue'),
    children: [
      {
        path: 'sdk-demo',
        name: ROUTE_NAMES.SDK_DEMO,
        component: () => import('../views/SDKDemo.vue'),
      },
    ]
  },
  {
    path: '/accept-invitation',
    name: ROUTE_NAMES.ACCEPT_INVITATION,
    component: () => import('../views/AcceptInvitation.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/verify-email',
    name: ROUTE_NAMES.VERIFY_EMAIL,
    component: () => import('../views/VerifyEmail.vue'),
    meta: { guest: true }
  },
  {
    path: '/forgot-password',
    name: ROUTE_NAMES.FORGOT_PASSWORD,
    component: () => import('../views/ForgotPassword.vue'),
    meta: { guest: true }
  },
  {
    path: '/reset-password',
    name: ROUTE_NAMES.RESET_PASSWORD,
    component: () => import('../views/ResetPassword.vue'),
    meta: { guest: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  }
});

router.beforeEach((to) => {
  const auth = useAuthStore();
  
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: ROUTE_NAMES.LOGIN };
  }
  
  if (to.meta.guest && auth.isAuthenticated) {
    return { name: ROUTE_NAMES.DASHBOARD };
  }

  if (to.meta.requiresAdmin && auth.user?.role !== 'ADMIN') {
    return { name: ROUTE_NAMES.DASHBOARD };
  }
});

export default router;
