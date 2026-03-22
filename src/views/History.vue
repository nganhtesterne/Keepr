<template>
  <div class="bg-surface font-body text-on-surface antialiased min-h-screen pb-32">
    <!-- TopAppBar -->
    <header class="w-full top-0 sticky z-40 bg-[#f7f9ff] dark:bg-slate-900 no-border">
      <div class="flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
        <div class="flex items-center gap-4">
          <button class="text-[#5865f2] dark:text-[#7986ff] hover:bg-[#f1f4fa] transition-colors p-2 rounded-xl active:scale-95 duration-200">
            <span class="material-symbols-outlined">menu</span>
          </button>
          <h1 class="text-xl font-bold text-[#181c21] dark:text-white font-headline tracking-tight">Sổ Thu Chi</h1>
        </div>
        <div class="flex items-center gap-2">
          <button class="text-[#5865f2] dark:text-[#7986ff] hover:bg-[#f1f4fa] transition-colors p-2 rounded-xl active:scale-95 duration-200">
            <span class="material-symbols-outlined">search</span>
          </button>
        </div>
      </div>
    </header>

    <main class="max-w-xl mx-auto px-6 py-8">
      <!-- Daily Header -->
      <div class="mb-10 flex justify-between items-end">
        <div class="space-y-1">
          <p class="text-on-surface-variant font-medium text-sm">Thứ Năm</p>
          <h2 class="font-headline font-extrabold text-3xl tracking-tight text-on-surface">24 Tháng 10</h2>
        </div>
        <div class="text-right">
          <p class="text-on-surface-variant font-label text-[10px] uppercase tracking-widest mb-1">Tổng Trong Ngày</p>
          <p class="font-headline font-bold text-2xl text-primary">10.312.500 ₫</p>
        </div>
      </div>

      <!-- Transactions Container -->
      <div class="space-y-12">
        <section v-for="(group, gIndex) in transactionGroups" :key="gIndex">
          <div class="flex items-center gap-4 mb-4">
            <span class="text-[10px] font-bold uppercase tracking-widest text-outline">{{ group.timeRange }}</span>
            <div class="h-[1px] flex-grow bg-surface-container-high"></div>
          </div>
          <div class="space-y-4">
            <div v-for="(tx, tIndex) in group.transactions" :key="tIndex" 
              class="group relative overflow-hidden bg-surface-container-lowest rounded-xl p-5 shadow-[0_4px_20px_rgba(24,28,33,0.02)] hover:shadow-[0_8px_30px_rgba(24,28,33,0.05)] transition-all cursor-pointer active:scale-[0.98]"
              :class="{ 'border border-primary/5 p-6': tx.featured }"
            >
              <div class="flex justify-between items-center" :class="{ 'items-start': tx.featured }">
                <div class="flex items-center gap-4" :class="{ 'gap-5': tx.featured }">
                  <div class="w-12 h-12 rounded-xl flex items-center justify-center" 
                    :class="[tx.featured ? 'w-14 h-14 bg-on-secondary-fixed-variant/10 text-on-secondary-fixed-variant' : tx.iconBg]"
                  >
                    <span class="material-symbols-outlined" :class="{ 'text-3xl': tx.featured }" :style="getIconStyle(tx.featured)">{{ tx.icon }}</span>
                  </div>
                  <div class="space-y-1" :class="{ 'space-y-2': tx.featured }">
                    <div>
                      <h3 class="font-semibold text-on-surface" :class="{ 'font-headline font-bold text-lg': tx.featured }">{{ tx.title }}</h3>
                      <p v-if="tx.subtitle" class="text-sm text-on-surface-variant">{{ tx.subtitle }}</p>
                    </div>
                    <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider" :class="tx.tagClass">
                      {{ tx.category }}
                    </span>
                  </div>
                </div>
                <div class="text-right">
                  <span class="font-headline font-bold text-lg text-on-surface" :class="{ 'text-xl font-extrabold': tx.featured }">{{ tx.amount }} ₫</span>
                  <p class="text-[10px] text-outline mt-1 font-medium" :class="{ 'font-semibold': tx.featured }">{{ tx.time }}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- Floating Action Button -->
      <button @click="$router.push('/confirm')" class="fixed bottom-28 right-6 w-14 h-14 bg-gradient-to-br from-primary to-primary-container text-white rounded-2xl shadow-xl flex items-center justify-center active:scale-90 transition-all z-50">
        <span class="material-symbols-outlined text-2xl" style="font-variation-settings: 'wght' 600;">add</span>
      </button>
    </main>

    <!-- BottomNavBar -->
    <nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-4 bg-white/80 backdrop-blur-2xl rounded-t-[32px] shadow-[0_-8px_48px_rgba(24,28,33,0.06)]">
      <router-link to="/" class="flex flex-col items-center gap-1 text-[#5865f2] bg-[#5865f2]/10 rounded-2xl px-4 py-2 active:scale-90 duration-300 ease-out">
        <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">account_balance_wallet</span>
        <span class="font-['Inter'] text-[10px] font-semibold uppercase tracking-wider">Sổ thu chi</span>
      </router-link>
      <router-link to="/insights" class="flex flex-col items-center gap-1 text-[#181c21]/40 px-4 py-2 hover:opacity-80 transition-opacity active:scale-90 duration-300 ease-out">
        <span class="material-symbols-outlined">insights</span>
        <span class="font-['Inter'] text-[10px] font-semibold uppercase tracking-wider">Phân tích</span>
      </router-link>
      <router-link to="/memory" class="flex flex-col items-center gap-1 text-[#181c21]/40 px-4 py-2 hover:opacity-80 transition-opacity active:scale-90 duration-300 ease-out">
        <span class="material-symbols-outlined">auto_awesome</span>
        <span class="font-['Inter'] text-[10px] font-semibold uppercase tracking-wider">Trí nhớ</span>
      </router-link>
      <router-link to="/history" class="flex flex-col items-center gap-1 text-[#181c21]/40 px-4 py-2 hover:opacity-80 transition-opacity active:scale-90 duration-300 ease-out">
        <span class="material-symbols-outlined">history</span>
        <span class="font-['Inter'] text-[10px] font-semibold uppercase tracking-wider">Lịch sử</span>
      </router-link>
      <router-link to="/profile" class="flex flex-col items-center gap-1 text-[#181c21]/40 px-4 py-2 hover:opacity-80 transition-opacity active:scale-90 duration-300 ease-out">
        <span class="material-symbols-outlined">person</span>
        <span class="font-['Inter'] text-[10px] font-semibold uppercase tracking-wider">Cá nhân</span>
      </router-link>
    </nav>
  </div>
</template>

<script setup lang="ts">
const transactionGroups = [
  {
    timeRange: '08:00 — 11:00',
    transactions: [
      { title: 'Cà Phê Espresso', category: 'Cà Phê', amount: '160.000', time: '08:42 SA', icon: 'coffee', iconBg: 'bg-tertiary-container/10 text-tertiary-container', tagClass: 'bg-tertiary-container/15 text-tertiary' },
      { title: 'Thẻ Tàu Tuần', category: 'Di Chuyển', amount: '1.125.000', time: '09:15 SA', icon: 'train', iconBg: 'bg-primary-container/10 text-primary-container', tagClass: 'bg-primary-container/15 text-primary-container' },
    ]
  },
  {
    timeRange: '12:00 — 17:00',
    transactions: [
      { 
        title: 'Apple Store Soho', 
        subtitle: 'Bàn phím Magic cho iPad', 
        category: 'Điện Tử', 
        amount: '8.725.000', 
        time: '02:30 CH', 
        icon: 'shopping_bag', 
        featured: true,
        tagClass: 'bg-secondary-container/30 text-on-secondary-container' 
      },
      { title: 'Cơm Trưa Bento', category: 'Ăn Ngoài', amount: '300.000', time: '12:45 CH', icon: 'restaurant', iconBg: 'bg-on-tertiary-fixed-variant/10 text-on-tertiary-fixed-variant', tagClass: 'bg-on-tertiary-fixed-variant/15 text-on-tertiary-fixed-variant' },
    ]
  }
];

const getIconStyle = (active: boolean | undefined) => {
  return {
    fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0"
  };
};
</script>

<style scoped>
.text-primary { color: #3d4ad8; }
.bg-primary { background-color: #3d4ad8; }
.bg-surface-container-lowest { background-color: #ffffff; }
.bg-surface-container-high { background-color: #e5e8ef; }
.text-on-surface { color: #181c21; }
.text-on-surface-variant { color: #454655; }
.text-outline { color: #767686; }
.text-tertiary { color: #954700; }
.bg-tertiary-container { background-color: #bb5a00; }
.text-tertiary-container { color: #bb5a00; }
.bg-primary-container { background-color: #5865f2; }
.text-primary-container { color: #5865f2; }
.bg-secondary-container { background-color: #b7bcfe; }
.text-on-secondary-container { color: #444a83; }
.bg-on-secondary-fixed-variant { background-color: #3c427a; }
.text-on-secondary-fixed-variant { color: #3c427a; }
.bg-on-tertiary-fixed-variant { background-color: #743500; }
.text-on-tertiary-fixed-variant { color: #743500; }
</style>
