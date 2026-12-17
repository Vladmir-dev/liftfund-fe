<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useLandingStore } from '../stores'
import { useAuthStore } from '../../../stores/auth'
import { storeToRefs } from 'pinia'
import NavHeader from '../components/NavHeader.vue'
import MainFooter from '../components/MainFooter.vue'
import MakeADonation from '../../donate/components/MakeADonation.vue'

const router = useRouter()
const store = useLandingStore()
const authStore = useAuthStore()
const { searchQuery, selectedCategory, filteredFundraisers } = storeToRefs(store)

onMounted(() => {
  store.fetchLiveCampaigns()
})

const navHeaderRef = ref<any>(null)
const closeDropdowns = () => {
  navHeaderRef.value?.closeDropdowns()
}

// Support Banner State
const showBanner = ref(true)

// Donation Modal State
const activeFundraiserId = ref<string | null>(null)

const activeFundraiser = computed(() => {
  return store.fundraisers.find(f => f.id === activeFundraiserId.value) || null
})

const openDonateModal = (id: string) => {
  activeFundraiserId.value = id
}

// Donation Modal

// Helper: Calculate progress percentage
const getProgressPercent = (raised: number, target: number) => {
  const percent = Math.round((raised / target) * 100)
  return percent > 100 ? 100 : percent
}

const startFundraiser = () => {
  router.push('/start-fundraiser')
}

const scrollToExplore = () => {
  document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="min-h-screen bg-[#fafaf8] text-slate-800 font-sans" @click="closeDropdowns">

    <!-- Support Banner (Top - Brand Tint) -->
    <div v-if="showBanner"
      class="bg-[#e0e7ff] text-[#312e81] py-2.5 px-4 text-xs sm:text-sm font-semibold border-b border-[#a5b4fc] transition-all duration-300">
      <div class="max-w-7xl mx-auto flex items-center justify-center relative">
        <div class="flex items-center gap-2">
          <span class="flex h-2 w-2 relative">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4f46e5] opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-[#4f46e5]"></span>
          </span>
          <span class="text-center">Support urgent earthquake relief and future recovery in Colombia. <RouterLink
              to="/donate/crisis-relief" class="underline text-[#312e81] hover:text-[#1e1b4b] font-black">Learn more</RouterLink></span>
        </div>
        <button @click="showBanner = false" class="text-[#312e81] hover:opacity-75 p-1 absolute right-0 hidden sm:block cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor"
            stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Reusable Navbar -->
    <NavHeader ref="navHeaderRef" />

    <!-- Hero Section -->
    <section class="max-w-7xl mx-auto px-4 pt-12 pb-20 text-center flex flex-col items-center">
      <span
        class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#c7d2fe] text-[#312e81] text-xs font-black uppercase tracking-wider mb-6">
        Community-powered fundraising
      </span>
      <h1 class="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 leading-[1.08] tracking-tight mb-8 max-w-4xl">
        Fund the moments <br class="hidden sm:inline" /> that matter
      </h1>
      <div v-if="authStore.isLoggedIn" class="mb-14">
        <button @click="startFundraiser"
          class="bg-[#312e81] hover:bg-[#1e1b4b] text-white text-base sm:text-lg font-bold px-10 py-4 rounded-full shadow-lg shadow-indigo-950/15 hover:shadow-xl hover:scale-[1.02] transition-all text-center cursor-pointer">
          Start a Fundraiser
        </button>
      </div>

      <!-- Bento-style impact photo grid -->
      <div class="w-full max-w-5xl mt-2 px-4">
        <div class="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-4 h-[300px] md:h-[400px]">
          <div class="col-span-2 row-span-2 rounded-3xl overflow-hidden shadow-lg border border-slate-100/50">
            <img src="https://images.unsplash.com/photo-1531983412531-1f49a365ffed?auto=format&fit=crop&q=80&w=800"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" alt="Family support" />
          </div>
          <div class="rounded-3xl overflow-hidden shadow-lg border border-slate-100/50">
            <img src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=500"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" alt="Volunteer help" />
          </div>
          <div class="rounded-3xl overflow-hidden shadow-lg border border-slate-100/50">
            <img src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=500"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" alt="Animal rescue support" />
          </div>
          <div class="col-span-2 rounded-3xl overflow-hidden shadow-lg border border-slate-100/50">
            <img src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" alt="Teamwork in action" />
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Banner (Highlights) -->
    <section class="py-16 text-center max-w-5xl mx-auto px-4">
      <span
        class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#c7d2fe] text-[#312e81] text-xs font-black uppercase tracking-wider mb-4">
        SUCCESS STORIES
      </span>
      <h2 class="text-3xl sm:text-5xl font-black text-slate-900 leading-tight tracking-tight mb-4 max-w-3xl mx-auto">
        Real people. Real causes. Real impact.
      </h2>
      <p class="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
        HelpFund brings people together around the causes they care about, built on transparency, security, and community support.
      </p>
      <button v-if="authStore.isLoggedIn" @click="startFundraiser"
        class="bg-[#312e81] hover:bg-[#1e1b4b] text-white font-bold px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer">
        Start a Fundraiser
      </button>
    </section>

    <!-- Fundraising on HelpFund is easy, powerful, and trusted -->
    <section id="how-it-works-preview" class="max-w-7xl mx-auto px-4 py-16">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <!-- Left Side: Lime Card with Phone Mockup -->
        <div class="lg:col-span-5 bg-[#c7d2fe] rounded-[32px] p-6 sm:p-10 flex items-center justify-center relative overflow-hidden shadow-inner min-h-[380px]">
          <div class="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 w-full max-w-xs text-left">
            <span class="bg-[#e0e7ff] text-[#312e81] text-[10px] font-black uppercase px-2.5 py-1 rounded-full inline-block mb-3">
              Campaign Goal
            </span>
            <h4 class="font-bold text-slate-800 text-sm mb-1">Emily's Medical Recovery</h4>
            <div class="flex items-baseline gap-1 text-slate-900 mb-2">
              <span class="text-xl font-black">$32,450</span>
              <span class="text-xs text-slate-400 font-semibold">raised of $50,000</span>
            </div>
            <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden mb-4">
              <div class="h-full bg-[#4f46e5] rounded-full w-[65%]"></div>
            </div>
            <button @click="scrollToExplore"
              class="w-full bg-[#312e81] hover:bg-[#1e1b4b] text-white text-xs font-bold py-3 rounded-xl transition-all text-center shadow-md">
              Explore fundraisers
            </button>
          </div>
        </div>

        <!-- Right Side: 3 Steps -->
        <div class="lg:col-span-7 flex flex-col text-left">
          <h2 class="text-3xl sm:text-4xl font-black text-slate-900 mb-8 leading-tight">
            Fundraising on HelpFund is simple, secure, and community-driven.
          </h2>

          <div class="flex flex-col gap-8">
            <!-- Step 1 -->
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-full bg-[#e0e7ff] text-[#312e81] border-2 border-[#c7d2fe] font-black text-lg flex items-center justify-center shrink-0">
                1
              </div>
              <div>
                <h3 class="text-lg font-bold text-slate-900 mb-1">Start with the basics</h3>
                <p class="text-slate-600 text-sm leading-relaxed mb-1.5">
                  Set your fundraising goal, name your fundraiser, and tell your unique story. Add a photo or video to engage readers.
                </p>
                <RouterLink to="/donate/supporter-space" class="text-[#312e81] hover:underline font-bold text-xs">
                  Learn more about starting →
                </RouterLink>
              </div>
            </div>

            <!-- Step 2 -->
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-full bg-[#e0e7ff] text-[#312e81] border-2 border-[#c7d2fe] font-black text-lg flex items-center justify-center shrink-0">
                2
              </div>
              <div>
                <h3 class="text-lg font-bold text-slate-900 mb-1">Share with friends</h3>
                <p class="text-slate-600 text-sm leading-relaxed">
                  Send emails, share on Facebook and Instagram, text your community, and post updates to keep donors involved in your journey.
                </p>
              </div>
            </div>

            <!-- Step 3 -->
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-full bg-[#e0e7ff] text-[#312e81] border-2 border-[#c7d2fe] font-black text-lg flex items-center justify-center shrink-0">
                3
              </div>
              <div>
                <h3 class="text-lg font-bold text-slate-900 mb-1">Accept donations & transfer</h3>
                <p class="text-slate-600 text-sm leading-relaxed">
                  Receive support from across the world. Request transfers directly to your bank account and thank your supporters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Fundraiser Discovery / Explorer Section (temporarily commented out)
     Fundraiser Discovery / Explorer Section 
    <section id="explore" class="bg-white border-y border-slate-100 py-20">
      <div class="max-w-7xl mx-auto px-4">

         Header 
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div class="text-left">
            <span class="text-[#312e81] font-black text-xs uppercase tracking-wider">Discover Fundraisers</span>
            <h2 class="text-3xl sm:text-4xl font-black text-slate-900 mt-2">
              Browse fundraisers by what you care about
            </h2>
          </div>
           Search bar inside explorer 
          <div class="relative w-full max-w-sm">
            <input type="text" v-model="searchQuery" placeholder="Search fundraisers..."
              class="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#312e81] focus:border-transparent text-sm transition-all bg-slate-50/50" />
            <svg class="absolute left-3.5 top-3 text-slate-400" xmlns="http://www.w3.org/2000/svg" width="16"
              height="16" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </div>
        </div>

         Category Tabs 
        <div class="flex items-center gap-2 overflow-x-auto pb-4 mb-8 -mx-4 px-4 scrollbar-none">
          <button @click="selectedCategory = null"
            class="px-5 py-2 rounded-full text-sm font-bold border transition-all whitespace-nowrap cursor-pointer"
            :class="!selectedCategory ? 'bg-[#312e81] border-[#312e81] text-white shadow-md shadow-indigo-950/15' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-[#e0e7ff] hover:text-[#312e81]'">
            All Fundraisers
          </button>
          <button v-for="cat in store.categories" :key="cat.id" @click="selectedCategory = cat.name"
            class="px-5 py-2 rounded-full text-sm font-bold border transition-all whitespace-nowrap cursor-pointer"
            :class="selectedCategory === cat.name ? 'bg-[#312e81] border-[#312e81] text-white shadow-md shadow-indigo-950/15' : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-[#e0e7ff] hover:text-[#312e81]'">
            {{ cat.name }}
          </button>
        </div>

         Cards Grid 
        <div v-if="filteredFundraisers.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="fund in filteredFundraisers" :key="fund.id" @click="router.push('/campaign/' + fund.id)"
            class="flex flex-col bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 cursor-pointer">
             Thumbnail Image 
            <div class="aspect-video relative overflow-hidden bg-slate-100">
              <img :src="fund.imageUrl"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                alt="Fundraiser image" />
              <span
                class="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-[#312e81] border border-[#a5b4fc] text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow-sm">
                {{ fund.category }}
              </span>
            </div>
             Body 
            <div class="p-6 flex-1 flex flex-col text-left">
              <span class="text-xs text-slate-400 font-semibold mb-2 flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="none" stroke="currentColor"
                  stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25z" />
                </svg>
                {{ fund.city }}, {{ fund.country }}
              </span>
              <RouterLink :to="'/campaign/' + fund.id"
                class="font-bold text-slate-800 hover:text-[#312e81] transition-colors mb-2 leading-snug line-clamp-1 block">
                {{ fund.title }}
              </RouterLink>
              <p class="text-slate-500 text-xs mb-4 line-clamp-2 leading-relaxed">
                {{ fund.description }}
              </p>

               Progress Bar (Brand Accent) 
              <div class="mt-auto pt-4 border-t border-slate-50">
                <div class="flex items-center justify-between text-xs font-bold text-slate-700 mb-1">
                  <span>{{ 'USD ' + fund.raisedAmount.toLocaleString() }} raised</span>
                  <span class="text-[#312e81] font-black">{{ getProgressPercent(fund.raisedAmount, fund.targetAmount) }}%</span>
                </div>
                <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div class="h-full bg-[#4f46e5] rounded-full transition-all duration-500"
                    :style="{ width: getProgressPercent(fund.raisedAmount, fund.targetAmount) + '%' }"></div>
                </div>
                <div class="flex items-center justify-between text-[11px] text-slate-400 mt-2 font-medium">
                  <span>{{ fund.donorCount }} donors</span>
                  <span>{{ fund.daysLeft }} days left</span>
                </div>
              </div>

               Quick Donate 
              <button @click.stop="openDonateModal(fund.id)"
                class="w-full mt-4 bg-[#e0e7ff] hover:bg-[#312e81] hover:text-white text-[#312e81] text-xs font-bold py-2.5 rounded-xl transition-all border border-[#c7d2fe] hover:border-[#312e81] text-center cursor-pointer">
                Donate Now
              </button>
            </div>
          </div>
        </div>

         Empty State 
        <div v-else class="py-20 text-center flex flex-col items-center">
          <svg class="text-slate-300 w-16 h-16 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none"
            stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
          </svg>
          <h3 class="text-lg font-bold text-slate-700 mb-1">No fundraisers found</h3>
          <p class="text-slate-400 text-sm">We couldn't find anything matching your search term.</p>
        </div>

      </div>
    </section>
    -->

    <!-- Success section yellow banner matching Image 5 (Warm Accent) -->
    <section class="bg-[#fb923c] py-16 sm:py-20 text-slate-900 border-y border-amber-500/20 text-center">
      <div class="max-w-5xl mx-auto px-4">
        <span
          class="bg-black/10 text-slate-950 text-xs font-black uppercase tracking-wider px-3.5 py-1 rounded-full">
          SUCCESS TIPS
        </span>
        <h2 class="text-3xl sm:text-4xl font-black tracking-tight mt-3 mb-4 leading-tight text-slate-950">
          Get what you need to help your fundraiser succeed on HelpFund
        </h2>
        <p class="text-slate-900/80 text-base sm:text-lg max-w-xl mx-auto mb-8 font-medium">
          Gain access to local donation organizers, share sheets, tax relief guidelines, and smart dashboards to analyze
          donor trends.
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-left">
          <div class="p-6 bg-white/85 backdrop-blur-sm rounded-2xl border border-white/60 shadow-sm">
            <h4 class="font-black text-slate-900 mb-2 text-base">HelpFund Toolkit</h4>
            <p class="text-xs text-slate-700 leading-relaxed">Pre-designed posters, social copy builders, and direct link QR codes to
              share your fundraiser offline.</p>
          </div>
          <div class="p-6 bg-white/85 backdrop-blur-sm rounded-2xl border border-white/60 shadow-sm">
            <h4 class="font-black text-slate-900 mb-2 text-base">Tax Deductibility</h4>
            <p class="text-xs text-slate-700 leading-relaxed">Verify 501(c)(3) tax exemptions for donors automatically and export tax
              receipt forms.</p>
          </div>
          <div class="p-6 bg-white/85 backdrop-blur-sm rounded-2xl border border-white/60 shadow-sm">
            <h4 class="font-black text-slate-900 mb-2 text-base">24/7 Safety Advisors</h4>
            <p class="text-xs text-slate-700 leading-relaxed">Chat with trust and safety specialists anytime to review compliance and
              secure withdrawals.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Mock Video section (Brand Curved Backdrop) -->
    <section class="max-w-6xl mx-auto px-4 py-20 text-center">
      <h2 class="text-3xl sm:text-4xl font-black text-slate-900 mb-10">How HelpFund works</h2>
      <div class="bg-[#c7d2fe] rounded-[36px] p-6 sm:p-12 relative overflow-hidden shadow-inner">
        <div
          class="relative rounded-3xl overflow-hidden aspect-video max-w-4xl mx-auto bg-slate-950 shadow-2xl border border-slate-900 group">
          <!-- Mock thumbnail image -->
          <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1200"
            class="w-full h-full object-cover opacity-60 group-hover:scale-101 transition-all duration-700"
            alt="Video cover" />

          <!-- Hover overlay -->
          <div
            class="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/10 transition-colors flex items-center justify-center">
            <button
              class="w-20 h-20 bg-[#312e81] hover:bg-[#1e1b4b] text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-all cursor-pointer">
              <svg class="ml-1" xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor"
                viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>

          <div
            class="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md text-white text-xs font-semibold py-1.5 px-4 rounded-full">
            Watch: Rebuilding communities together (2:45)
          </div>
        </div>
      </div>
    </section>

    <!-- Trusted Leader (Brand Dark Section) -->
    <section class="bg-[#312e81] text-white py-20 sm:py-24 border-t border-indigo-950 text-left">
      <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <span class="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#c7d2fe] text-[#312e81] text-xs font-black uppercase tracking-wider mb-4">
            Trust & Safety
          </span>
          <h2 class="text-3xl sm:text-5xl font-black mt-2 mb-8 text-white leading-tight">
            Built on trust, safety, and transparency.
          </h2>
          <div class="flex flex-col gap-6">
            <div class="flex items-start gap-4">
              <div
                class="w-7 h-7 rounded-full bg-[#c7d2fe] text-[#312e81] flex items-center justify-center shrink-0 mt-0.5 font-black text-sm">
                ✓</div>
              <div>
                <h4 class="font-bold text-base mb-1 text-white">HelpFund Donor Promise</h4>
                <p class="text-xs sm:text-sm text-indigo-100/80 leading-relaxed">In the rare event that something isn't right, we will
                  refund your donation or redirect it appropriately. Your trust is our commitment.</p>
              </div>
            </div>
            <div class="flex items-start gap-4">
              <div
                class="w-7 h-7 rounded-full bg-[#c7d2fe] text-[#312e81] flex items-center justify-center shrink-0 mt-0.5 font-black text-sm">
                ✓</div>
              <div>
                <h4 class="font-bold text-base mb-1 text-white">Fraud Prevention Experts</h4>
                <p class="text-xs sm:text-sm text-indigo-100/80 leading-relaxed">Our advanced automated systems and manual audits check
                  details of campaigns daily to prevent bad actors and verify bank documents.</p>
              </div>
            </div>
            <div class="flex items-start gap-4">
              <div
                class="w-7 h-7 rounded-full bg-[#c7d2fe] text-[#312e81] flex items-center justify-center shrink-0 mt-0.5 font-black text-sm">
                ✓</div>
              <div>
                <h4 class="font-bold text-base mb-1 text-white">Simple, Instant Withdrawals</h4>
                <p class="text-xs sm:text-sm text-indigo-100/80 leading-relaxed">Fundraisers don't have to reach their target to
                  withdraw. Take out what you need, whenever you need it, with secure local bank connections.</p>
              </div>
            </div>
          </div>
        </div>
        <div class="flex justify-center">
          <div
            class="relative max-w-sm w-full aspect-square rounded-3xl overflow-hidden bg-white shadow-2xl border border-indigo-900/40">
            <img src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=500"
              class="w-full h-full object-cover" alt="Volunteer profile" />
            <div
              class="absolute bottom-6 left-6 right-6 p-5 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-100 shadow-xl text-left">
              <h4 class="font-black text-xs text-[#312e81] mb-1 uppercase tracking-wide">Impact Highlight</h4>
              <p class="text-xs text-slate-700 leading-relaxed font-medium">"Having safety advisers walk me through the tax guidelines was
                incredibly helpful. Highly secure platform!"</p>
              <span class="block text-[10px] text-slate-500 mt-2 font-bold">— Maria S., Volunteer Organizer</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Reusable Footer -->
    <MainFooter />

    <!-- Donation Modal -->
    <MakeADonation :open="!!activeFundraiserId" :target="activeFundraiser"
      @update:open="activeFundraiserId = $event ? activeFundraiserId : null" />

  </div>
</template>

<style scoped>
/* Extra utility to hide default scrollbars */
.scrollbar-none::-webkit-scrollbar {
  display: none;
}

.scrollbar-none {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
