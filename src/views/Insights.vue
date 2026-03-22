<template>
  <div class="bg-surface text-on-surface min-h-screen pb-32">
    <!-- TopAppBar -->
    <header class="fixed top-0 w-full z-50 bg-[#f7f9ff]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(24,28,33,0.04)]">
      <div class="flex items-center justify-between px-6 py-4 w-full">
        <div class="flex items-center gap-4">
          <button class="text-[#181c21]/60 active:scale-95 duration-200">
            <span class="material-symbols-outlined">menu</span>
          </button>
          <span class="font-['Manrope'] font-black text-[#181c21] text-xl">Ledger</span>
        </div>
        <div class="flex items-center gap-4">
          <button class="text-[#181c21]/60 hover:bg-[#f1f4fa] p-2 rounded-full transition-colors active:scale-95">
            <span class="material-symbols-outlined">calendar_today</span>
          </button>
        </div>
      </div>
    </header>

    <main class="pt-24 px-6 max-w-4xl mx-auto space-y-8">
      <!-- Summary Section -->
      <section class="space-y-2">
        <h2 class="font-headline font-bold text-on-surface-variant text-sm uppercase tracking-widest px-1">Tổng chi tiêu</h2>
        <div class="bg-surface-container-lowest rounded-[32px] p-8 editorial-shadow border border-white/50 relative overflow-hidden">
          <div class="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          <div class="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span class="font-headline font-extrabold text-5xl md:text-6xl tracking-tighter text-on-surface">58.800k</span>
              <span class="font-headline font-bold text-2xl text-primary ml-1 uppercase">vnd</span>
            </div>
            <div class="flex items-center gap-2 text-primary font-semibold bg-primary/10 px-4 py-2 rounded-full text-sm">
              <span class="material-symbols-outlined text-sm">trending_up</span>
              <span>+12.4% so với tháng trước</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Insights Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Weekly Spending Chart -->
        <section class="space-y-4">
          <div class="flex items-center justify-between px-1">
            <h3 class="font-headline font-bold text-lg text-on-surface">Dòng tiền tuần</h3>
            <span class="text-xs font-semibold text-on-surface-variant/60 uppercase tracking-tighter">14 thg 8 - 20 thg 8</span>
          </div>
          <div class="bg-surface-container-low rounded-[32px] p-8 h-64 flex items-end justify-around gap-2">
            <div v-for="(day, index) in weeklyData" :key="index" class="flex flex-col items-center gap-3 w-full group">
              <div 
                class="w-full rounded-full transition-colors"
                :class="[day.active ? 'bg-primary shadow-lg shadow-primary/20' : 'bg-primary/20 group-hover:bg-primary/30']"
                :style="{ height: day.height + '%' }"
              ></div>
              <span class="text-[10px] font-bold" :class="day.active ? 'text-primary' : 'text-on-surface-variant/40'">{{ day.label }}</span>
            </div>
          </div>
        </section>

        <!-- Category Breakdown -->
        <section class="space-y-4">
          <div class="flex items-center justify-between px-1">
            <h3 class="font-headline font-bold text-lg text-on-surface">Danh mục hàng đầu</h3>
            <button class="text-primary text-xs font-bold uppercase tracking-wider">Xem tất cả</button>
          </div>
          <div class="bg-surface-container-lowest rounded-[32px] p-6 space-y-6 editorial-shadow">
            <div v-for="(cat, index) in categories" :key="index" class="space-y-3">
              <div class="flex justify-between items-center">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-2xl flex items-center justify-center" :class="cat.bg">
                    <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">{{ cat.icon }}</span>
                  </div>
                  <span class="font-bold text-on-surface">{{ cat.name }}</span>
                </div>
                <span class="font-bold text-on-surface">{{ cat.amount }} VND</span>
              </div>
              <div class="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                <div class="h-full rounded-full" :class="cat.color" :style="{ width: cat.percent + '%' }"></div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- Budget Glass Card -->
      <section class="bg-gradient-to-br from-primary to-primary-container rounded-[32px] p-8 text-on-primary flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
        <div class="absolute inset-0 bg-white/5 backdrop-blur-3xl opacity-20"></div>
        <div class="relative z-10">
          <h4 class="font-headline font-extrabold text-2xl">Ngân sách tháng</h4>
          <p class="text-on-primary/70 font-medium">Bạn còn lại 37.200k VND cho tháng 8</p>
        </div>
        <div class="relative z-10">
          <button class="bg-white text-primary font-bold px-8 py-4 rounded-xl active:scale-95 duration-200 shadow-xl shadow-black/10">
            Điều chỉnh ngân sách
          </button>
        </div>
      </section>
    </main>

    <!-- BottomNavBar -->
    <nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-4 bg-white/80 backdrop-blur-2xl rounded-t-[32px] shadow-[0_-8px_48px_rgba(24,28,33,0.06)]">
      <router-link to="/" class="flex flex-col items-center gap-1 text-[#181c21]/40 px-4 py-2 hover:opacity-80 transition-opacity active:scale-90 duration-300 ease-out">
        <span class="material-symbols-outlined">account_balance_wallet</span>
        <span class="font-['Inter'] text-[10px] font-semibold uppercase tracking-wider">Sổ thu chi</span>
      </router-link>
      <router-link to="/insights" class="flex flex-col items-center gap-1 text-[#5865f2] bg-[#5865f2]/10 rounded-2xl px-4 py-2 hover:opacity-80 transition-opacity active:scale-90 duration-300 ease-out">
        <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">insights</span>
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
const weeklyData = [
  { label: 'T2', height: 40, active: false },
  { label: 'T3', height: 60, active: false },
  { label: 'T4', height: 90, active: true },
  { label: 'T5', height: 30, active: false },
  { label: 'T6', height: 75, active: false },
  { label: 'T7', height: 45, active: false },
  { label: 'CN', height: 25, active: false },
];

const categories = [
  { name: 'Ăn uống', amount: '28.800k', percent: 48, icon: 'restaurant', bg: 'bg-orange-100 text-orange-600', color: 'bg-orange-500' },
  { name: 'Di chuyển', amount: '15.600k', percent: 26, icon: 'directions_car', bg: 'bg-blue-100 text-blue-600', color: 'bg-blue-500' },
  { name: 'Đồ uống', amount: '10.080k', percent: 18, icon: 'local_bar', bg: 'bg-purple-100 text-purple-600', color: 'bg-purple-500' },
  { name: 'Khác', amount: '4.320k', percent: 8, icon: 'more_horiz', bg: 'bg-slate-100 text-slate-600', color: 'bg-slate-500' },
];
</script>

<style scoped>
.editorial-shadow { box-shadow: 0 8px 32px rgba(24, 28, 33, 0.04); }
.text-primary { color: #3d4ad8; }
.bg-primary { background-color: #3d4ad8; }
.bg-surface-container-lowest { background-color: #ffffff; }
.bg-surface-container-low { background-color: #f1f4fa; }
.bg-surface-container { background-color: #ebeef5; }
.text-on-surface { color: #181c21; }
.text-on-surface-variant { color: #454655; }
.bg-primary-container { background-color: #5865f2; }
.text-on-primary { color: #ffffff; }
</style>
