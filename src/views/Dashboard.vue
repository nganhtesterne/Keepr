<template>
  <div class="bg-background font-body text-on-background min-h-screen pb-32">
    <!-- TopAppBar Section -->
    <header class="fixed top-0 w-full z-50 bg-[#f7f9ff]/80 backdrop-blur-xl flex items-center justify-between px-6 py-4 shadow-[0_8px_32px_rgba(24,28,33,0.04)]">
      <div class="flex items-center gap-3">
        <button class="p-2 rounded-xl text-[#181c21]/60 hover:bg-[#f1f4fa] transition-colors active:scale-95 duration-200">
          <span class="material-symbols-outlined">menu</span>
        </button>
        <span class="font-headline font-black text-[#181c21] text-xl">Ledger</span>
      </div>
      <div class="flex items-center gap-2">
        <button class="p-2 rounded-xl text-[#181c21]/60 hover:bg-[#f1f4fa] transition-colors active:scale-95 duration-200">
          <span class="material-symbols-outlined">calendar_today</span>
        </button>
      </div>
    </header>

    <main class="pt-24 px-6 max-w-2xl mx-auto space-y-10">
      <!-- Hero Header -->
      <section class="text-center space-y-2 py-6">
        <h1 class="font-headline font-extrabold text-5xl tracking-tight text-on-surface">
          Tổng hôm nay: <span class="text-primary">135k</span>
        </h1>
        <p class="font-body text-on-surface-variant/60 font-medium">3 mục đã nhập</p>
      </section>

      <!-- Main Input Module -->
      <section class="space-y-6">
        <div class="relative group">
          <input 
            class="w-full bg-surface-container-lowest text-on-surface placeholder:text-outline-variant font-headline font-bold text-2xl py-8 px-8 rounded-[32px] border-none shadow-[0_12px_48px_rgba(24,28,33,0.06)] focus:ring-4 focus:ring-primary/10 transition-all text-center" 
            placeholder="VD: cà phê 25k" 
            type="text"
          />
        </div>
        <!-- Action Row -->
        <div class="flex items-center justify-center gap-4">
          <button class="flex items-center gap-2 bg-gradient-to-br from-primary to-primary-container text-on-primary px-8 py-4 rounded-xl font-bold font-headline shadow-lg shadow-primary/20 active:scale-95 duration-200">
            <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">add</span>
            Thêm
          </button>
          <button class="flex items-center gap-2 bg-surface-container-high text-primary px-8 py-4 rounded-xl font-bold font-headline active:scale-95 duration-200">
            <span class="material-symbols-outlined">mic</span>
            Giọng nói
          </button>
        </div>
      </section>

      <!-- Recent Entries -->
      <section class="space-y-6 pt-4">
        <div class="flex items-center justify-between">
          <h2 class="font-headline font-bold text-xl text-on-surface">Gần đây</h2>
          <button class="text-primary font-bold text-sm">Xem tất cả</button>
        </div>
        <div class="space-y-4">
          <!-- Entry 1 -->
          <div class="group flex items-center justify-between p-5 bg-surface-container-lowest rounded-[24px] shadow-[0_4px_20px_rgba(24,28,33,0.03)] hover:shadow-md transition-shadow">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-2xl bg-[#ffb689]/15 text-tertiary flex items-center justify-center">
                <span class="material-symbols-outlined">restaurant</span>
              </div>
              <div>
                <p class="font-headline font-bold text-on-surface">ăn trưa</p>
                <span class="font-body text-xs font-semibold uppercase tracking-wider text-tertiary">Ăn uống</span>
              </div>
            </div>
            <div class="text-right">
              <p class="font-headline font-black text-lg text-on-surface">40k</p>
              <p class="text-[10px] text-on-surface-variant/40 font-bold uppercase">12:30 CH</p>
            </div>
          </div>
          <!-- Entry 2 -->
          <div class="group flex items-center justify-between p-5 bg-surface-container-lowest rounded-[24px] shadow-[0_4px_20px_rgba(24,28,33,0.03)] hover:shadow-md transition-shadow">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-2xl bg-secondary-container/20 text-secondary flex items-center justify-center">
                <span class="material-symbols-outlined">local_cafe</span>
              </div>
              <div>
                <p class="font-headline font-bold text-on-surface">cà phê</p>
                <span class="font-body text-xs font-semibold uppercase tracking-wider text-secondary">Thức uống</span>
              </div>
            </div>
            <div class="text-right">
              <p class="font-headline font-black text-lg text-on-surface">25k</p>
              <p class="text-[10px] text-on-surface-variant/40 font-bold uppercase">10:15 SA</p>
            </div>
          </div>
          <!-- Entry 3 -->
          <div class="group flex items-center justify-between p-5 bg-surface-container-lowest rounded-[24px] shadow-[0_4px_20px_rgba(24,28,33,0.03)] hover:shadow-md transition-shadow">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-2xl bg-[#5865f2]/10 text-primary flex items-center justify-center">
                <span class="material-symbols-outlined">directions_bus</span>
              </div>
              <div>
                <p class="font-headline font-bold text-on-surface">xe buýt</p>
                <span class="font-body text-xs font-semibold uppercase tracking-wider text-primary">Di chuyển</span>
              </div>
            </div>
            <div class="text-right">
              <p class="font-headline font-black text-lg text-on-surface">10k</p>
              <p class="text-[10px] text-on-surface-variant/40 font-bold uppercase">08:45 SA</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Budget Visualizer -->
      <section class="bg-surface-container-low p-6 rounded-[32px] space-y-4">
        <div class="flex justify-between items-center">
          <p class="font-headline font-bold text-on-surface">Ngân sách ngày</p>
          <p class="font-body text-sm font-semibold text-on-surface-variant">Đã dùng 68%</p>
        </div>
        <div class="h-3 w-full bg-surface-container-highest rounded-full overflow-hidden">
          <div class="h-full bg-primary rounded-full w-[68%]"></div>
        </div>
      </section>
    </main>

    <!-- BottomNavBar Section -->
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
</script>

<style scoped>
.bg-background { background-color: #f7f9ff; }
.text-on-background { color: #181c21; }
.text-primary { color: #3d4ad8; }
.bg-primary { background-color: #3d4ad8; }
.from-primary { --tw-gradient-from: #3d4ad8; --tw-gradient-to: rgb(61 74 216 / 0); --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to); }
.to-primary-container { --tw-gradient-to: #5865f2; }
.text-on-primary { color: #ffffff; }
.bg-surface-container-lowest { background-color: #ffffff; }
.bg-surface-container-low { background-color: #f1f4fa; }
.bg-surface-container-high { background-color: #e5e8ef; }
.bg-surface-container-highest { background-color: #e0e2e9; }
.text-on-surface { color: #181c21; }
.text-on-surface-variant { color: #454655; }
.text-outline-variant { color: #c6c5d7; }
.text-tertiary { color: #954700; }
.bg-secondary-container { background-color: #b7bcfe; }
.text-secondary { color: #545994; }
</style>
