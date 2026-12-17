import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'landing',
      component: () => import('../domains/landing/views/LandingPage.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../domains/auth/views/LoginView.vue'),
    },
    {
      path: '/signup',
      name: 'signup',
      component: () => import('../domains/auth/views/SignupView.vue'),
    },
    {
      path: '/start-fundraiser',
      name: 'start-fundraiser',
      component: () => import('../domains/auth/views/SignupJourneyView.vue'),
    },
    {
      path: '/set-password',
      name: 'set-password',
      component: () => import('../domains/auth/views/SetPasswordView.vue'),
    },
    {
      path: '/resetPassword',
      redirect: (to) => ({ path: '/set-password', query: to.query }),
    },
    {
      path: '/admin/users',
      name: 'admin-users',
      component: () => import('../domains/admin/views/AdminUsersView.vue'),
    },
    {
      path: '/admin/settings',
      name: 'admin-settings',
      component: () => import('../domains/admin/views/AdminSettingsView.vue'),
    },
    {
      path: '/campaign/:id',
      name: 'campaign-detail',
      component: () => import('../domains/donate/views/CampaignDetailView.vue'),
    },
    {
      path: '/campaign/:id/dashboard',
      name: 'campaign-dashboard',
      component: () => import('../domains/donate/views/CampaignDashboardView.vue'),
    },
    {
      path: '/donate/categories',
      name: 'donate-categories',
      component: () => import('../domains/donate/views/DonateCategories.vue'),
    },
    {
      path: '/donate/crisis-relief',
      name: 'crisis-relief',
      component: () => import('../domains/donate/views/CrisisRelief.vue'),
    },
    {
      path: '/donate/social-impact',
      name: 'social-impact',
      component: () => import('../domains/donate/views/SocialImpactFunds.vue'),
    },
    {
      path: '/donations/success',
      name: 'donation-success',
      component: () => import('../domains/donate/views/DonationSuccessView.vue'),
    },
    {
      path: '/donate/supporter-space',
      name: 'supporter-space',
      component: () => import('../domains/donate/views/SupporterSpace.vue'),
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('../domains/auth/views/ProfileView.vue'),
    },
    {
      path: '/my-fundraisers',
      name: 'my-fundraisers',
      component: () => import('../domains/auth/views/MyFundraisersView.vue'),
    },
    {
      path: '/your-impact',
      name: 'your-impact',
      component: () => import('../domains/auth/views/YourImpactView.vue'),
    },
    // Messages temporarily disabled in the UI.
    {
      path: '/messages',
      redirect: '/',
    },
    {
      path: '/account-settings',
      alias: '/account/settings',
      name: 'account-settings',
      component: () => import('../domains/auth/views/AccountSettingsView.vue'),
    },
  ],
})

// Prevent logged-out users from reaching the campaign creation flow.
router.beforeEach((to) => {
  const isLoggedIn = !!localStorage.getItem('helpfund_accessToken')
  if (to.name === 'start-fundraiser' && !isLoggedIn) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
})

export default router
