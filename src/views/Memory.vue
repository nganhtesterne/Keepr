<template>
  <div class="bg-surface text-on-surface min-h-screen pb-32">
    <!-- TopAppBar -->
    <header class="w-full top-0 sticky z-50 bg-[#f7f9ff] dark:bg-slate-900">
      <div class="flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
        <div class="flex items-center gap-4">
          <button class="text-[#5865f2] active:scale-95 duration-200 hover:bg-[#f1f4fa] p-2 rounded-xl">
            <span class="material-symbols-outlined">menu</span>
          </button>
          <h1 class="font-['Manrope'] font-bold text-xl tracking-tight text-[#181c21] dark:text-white">The Ledger</h1>
        </div>
        <div class="flex items-center gap-2">
          <button class="text-[#5865f2] active:scale-95 duration-200 hover:bg-[#f1f4fa] p-2 rounded-xl">
            <span class="material-symbols-outlined">search</span>
          </button>
        </div>
      </div>
    </header>

    <main class="max-w-3xl mx-auto px-6 pt-8">
      <!-- Hero Section -->
      <section class="mb-10">
        <h2 class="font-headline text-3xl font-extrabold tracking-tight mb-3">Trí nhớ</h2>
        <div class="bg-primary-container/5 rounded-xl p-5 flex gap-4 items-start">
          <span class="material-symbols-outlined text-primary-container" style="font-variation-settings: 'FILL' 1;">lightbulb</span>
          <p class="text-sm text-on-surface-variant font-medium leading-relaxed">
            Ứng dụng học hỏi từ các chỉnh sửa của bạn; bạn có thể điều chỉnh tại đây. Những từ khóa này giúp tự động phân loại các giao dịch của bạn.
          </p>
        </div>
      </section>

      <!-- Search & Filter -->
      <div class="mb-8">
        <div class="relative group">
          <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline-variant group-focus-within:text-primary transition-colors">search</span>
          <input class="w-full bg-surface-container-lowest border-none rounded-xl py-4 pl-12 pr-4 shadow-sm focus:ring-2 focus:ring-primary/20 text-on-surface placeholder:text-outline-variant font-medium" placeholder="Tìm kiếm từ khóa..." type="text"/>
        </div>
      </div>

      <!-- Keyword Bento Grid / List -->
      <div class="space-y-4">
        <div class="flex items-center justify-between mb-2">
          <h3 class="font-headline font-bold text-on-surface-variant uppercase tracking-widest text-xs">Liên kết gần đây</h3>
          <span class="text-[10px] font-bold text-primary px-2 py-1 bg-primary/10 rounded-full">TỔNG CỘNG 32</span>
        </div>

        <div class="space-y-3">
          <div v-for="(item, index) in memoryItems" :key="index" class="group relative bg-surface-container-lowest rounded-xl p-4 flex items-center justify-between hover:shadow-md transition-all cursor-pointer">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-xl flex items-center justify-center" :class="item.bg">
                <span class="material-symbols-outlined">{{ item.icon }}</span>
              </div>
              <div>
                <p class="font-bold text-on-surface">{{ item.keyword }}</p>
                <div class="flex items-center gap-1.5 mt-0.5">
                  <span class="material-symbols-outlined text-[14px] text-outline">arrow_forward</span>
                  <span class="text-xs font-semibold text-outline uppercase tracking-wider">{{ item.category }}</span>
                </div>
              </div>
            </div>
            <div class="flex gap-2">
              <button class="p-2 text-outline-variant hover:text-primary-container transition-colors">
                <span class="material-symbols-outlined">edit</span>
              </button>
              <button class="p-2 text-outline-variant hover:text-error transition-colors">
                <span class="material-symbols-outlined">delete</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Asymmetric Insight Card -->
      <section class="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-surface-container-low rounded-[2rem] p-8 flex flex-col justify-between aspect-square">
          <div>
            <span class="material-symbols-outlined text-primary mb-4 block text-4xl" style="font-variation-settings: 'FILL' 1;">auto_awesome</span>
            <h4 class="font-headline text-2xl font-bold leading-tight mb-2">Tự động rõ ràng</h4>
            <p class="text-on-surface-variant text-sm font-medium">92% các giao dịch của bạn đã được phân loại tự động trong tháng trước bằng các mẫu này.</p>
          </div>
          <div class="mt-4">
            <button class="text-primary font-bold text-sm flex items-center gap-2 group">
              Xem thống kê
              <span class="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>
        </div>
        <div class="space-y-6">
          <div class="bg-primary bg-gradient-to-br from-primary to-primary-container rounded-[2rem] p-8 text-on-primary shadow-xl">
            <h4 class="font-headline text-xl font-bold mb-4">Thêm mẫu thủ công</h4>
            <p class="text-primary-fixed text-sm mb-6 opacity-90 font-medium">Buộc một từ khóa cụ thể luôn áp dụng cho một danh mục ngân sách nhất định.</p>
            <button class="w-full bg-surface-container-lowest text-primary py-4 rounded-xl font-bold active:scale-95 duration-200 transition-all">
              Tạo quy tắc mới
            </button>
          </div>
          <div class="bg-surface-container-highest/30 rounded-[2rem] p-8 border border-white/40 backdrop-blur-sm">
            <p class="text-xs font-bold text-outline-variant uppercase tracking-widest mb-2">MẸO HAY</p>
            <p class="text-on-surface font-semibold italic text-sm">"Từ khóa ngắn hơn sẽ bắt được nhiều giao dịch hơn. Hãy thử 'Apple' thay vì 'Apple Store Fifth Avenue'."</p>
          </div>
        </div>
      </section>
    </main>

    <!-- BottomNavBar -->
    <nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-4 bg-white/80 backdrop-blur-2xl rounded-t-[32px] shadow-[0_-8px_48px_rgba(24,28,33,0.06)]">
      <router-link to="/" class="flex flex-col items-center gap-1 text-[#181c21]/40 px-4 py-2 hover:opacity-80 transition-opacity active:scale-90 duration-300 ease-out">
        <span class="material-symbols-outlined">account_balance_wallet</span>
        <span class="font-['Inter'] text-[10px] font-semibold uppercase tracking-wider">Sổ thu chi</span>
      </router-link>
      <router-link to="/insights" class="flex flex-col items-center gap-1 text-[#181c21]/40 px-4 py-2 hover:opacity-80 transition-opacity active:scale-90 duration-300 ease-out">
        <span class="material-symbols-outlined">insights</span>
        <span class="font-['Inter'] text-[10px] font-semibold uppercase tracking-wider">Phân tích</span>
      </router-link>
      <router-link to="/memory" class="flex flex-col items-center gap-1 text-[#5865f2] bg-[#5865f2]/10 rounded-2xl px-4 py-2 hover:opacity-80 transition-opacity active:scale-90 duration-300 ease-out">
        <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">auto_awesome</span>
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
const memoryItems = [
  { keyword: 'cafe', category: 'Đồ uống', icon: 'local_cafe', bg: 'bg-tertiary-container/10 text-tertiary-container' },
  { keyword: 'uber', category: 'Di chuyển', icon: 'directions_bus', bg: 'bg-secondary-container/10 text-secondary' },
  { keyword: 'whole foods', category: 'Thực phẩm', icon: 'shopping_basket', bg: 'bg-primary-container/10 text-primary-container' },
  { keyword: 'equinox', category: 'Sức khỏe', icon: 'fitness_center', bg: 'bg-on-tertiary-fixed-variant/10 text-on-tertiary-fixed-variant' },
  { keyword: 'netflix', category: 'Giải trí', icon: 'movie', bg: 'bg-error-container/20 text-error' },
];
</script>

<style scoped>
.text-primary { color: #3d4ad8; }
.bg-primary { background-color: #3d4ad8; }
.text-on-primary { color: #ffffff; }
.bg-surface-container-lowest { background-color: #ffffff; }
.bg-surface-container-low { background-color: #f1f4fa; }
.bg-surface-container-highest { background-color: #e0e2e9; }
.text-on-surface { color: #181c21; }
.text-on-surface-variant { color: #454655; }
.text-outline { color: #767686; }
.text-outline-variant { color: #c6c5d7; }
.text-error { color: #ba1a1a; }
.bg-error-container { background-color: #ffdad6; }
.bg-primary-container { background-color: #5865f2; }
.text-primary-container { color: #5865f2; }
.bg-secondary-container { background-color: #b7bcfe; }
.text-secondary { color: #545994; }
.bg-tertiary-container { background-color: #bb5a00; }
.text-tertiary-container { color: #bb5a00; }
.bg-on-tertiary-fixed-variant { background-color: #743500; }
.text-on-tertiary-fixed-variant { color: #743500; }
.text-primary-fixed { color: #e0e0ff; }
</style>
