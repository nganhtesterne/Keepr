<template>
  <div class="bg-surface font-body text-on-surface min-h-screen flex flex-col">
    <!-- Top App Bar -->
    <header class="w-full top-0 sticky z-40 bg-[#f7f9ff]">
      <div class="flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
        <div class="flex items-center gap-4">
          <button class="text-[#5865f2] active:scale-95 duration-200 hover:bg-[#f1f4fa] p-2 rounded-full transition-colors">
            <span class="material-symbols-outlined">menu</span>
          </button>
          <h1 class="font-headline font-bold text-xl tracking-tight text-[#181c21]">Sổ Thu Chi</h1>
        </div>
        <div class="flex items-center gap-2">
          <button class="text-[#5865f2] active:scale-95 duration-200 hover:bg-[#f1f4fa] p-2 rounded-full transition-colors">
            <span class="material-symbols-outlined">search</span>
          </button>
        </div>
      </div>
    </header>

    <!-- Main Content Canvas (Background Context) -->
    <main class="flex-1 max-w-7xl mx-auto w-full px-6 pt-8 pb-32">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Summary Bento -->
        <div class="col-span-1 md:col-span-2 bg-surface-container-low p-8 rounded-[2rem] flex flex-col justify-between aspect-[2/1] md:aspect-auto">
          <div>
            <span class="font-label text-xs font-semibold uppercase tracking-widest text-secondary">Tổng số dư</span>
            <h2 class="font-headline text-5xl font-extrabold mt-2 tracking-tighter text-on-surface">312.000.000₫</h2>
          </div>
          <div class="flex gap-4 mt-8">
            <div class="bg-surface-container-lowest p-4 rounded-xl flex-1">
              <span class="font-label text-[10px] font-bold uppercase text-outline">Thu nhập tháng</span>
              <p class="font-headline text-xl font-bold text-primary mt-1">+105.000.000₫</p>
            </div>
            <div class="bg-surface-container-lowest p-4 rounded-xl flex-1">
              <span class="font-label text-[10px] font-bold uppercase text-outline">Chi tiêu tháng</span>
              <p class="font-headline text-xl font-bold text-error mt-1">-46.000.000₫</p>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Modal Backdrop -->
    <div class="fixed inset-0 bg-on-surface/10 backdrop-blur-sm z-50 flex items-end justify-center">
      <!-- Bottom Sheet Modal -->
      <div class="w-full max-w-2xl bg-surface-container-lowest rounded-t-[2.5rem] shadow-[0_-8px_48px_rgba(24,28,33,0.08)] px-8 pt-4 pb-12 translate-y-0 transition-transform duration-500 border-t border-white/40">
        <!-- Drag Handle -->
        <div class="w-12 h-1.5 bg-outline-variant/30 rounded-full mx-auto mb-8"></div>
        <div class="max-w-md mx-auto">
          <header class="mb-8 text-center">
            <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-container/10 text-primary-container mb-4">
              <span class="material-symbols-outlined text-3xl" style="font-variation-settings: 'FILL' 1;">receipt_long</span>
            </div>
            <h2 class="font-headline text-2xl font-extrabold tracking-tight text-on-surface">Xác nhận giao dịch</h2>
            <p class="text-outline text-sm mt-1">Kiểm tra lại thông tin chi tiêu mới nhất của bạn</p>
          </header>
          <form class="space-y-8" @submit.prevent>
            <!-- Amount Field -->
            <div class="space-y-2">
              <label class="font-label text-[10px] font-bold uppercase tracking-widest text-outline ml-1">Số tiền giao dịch</label>
              <div class="relative group">
                <span class="absolute right-6 top-1/2 -translate-y-1/2 font-headline font-bold text-2xl text-primary">₫</span>
                <input class="w-full bg-surface-container-low border-none rounded-2xl py-6 pl-6 pr-12 font-headline text-3xl font-extrabold text-on-surface focus:ring-4 focus:ring-primary/10 transition-all outline-none" placeholder="0" type="number" value="1062500"/>
              </div>
            </div>
            <!-- Category Segmented Pills -->
            <div class="space-y-4">
              <label class="font-label text-[10px] font-bold uppercase tracking-widest text-outline ml-1">Danh mục</label>
              <div class="flex flex-wrap gap-3">
                <button v-for="cat in categories" :key="cat.name" 
                  class="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-label text-sm font-semibold transition-all"
                  :class="[cat.active ? 'bg-primary-container text-on-primary-container shadow-lg shadow-primary/20' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high']"
                  type="button"
                >
                  <span class="material-symbols-outlined text-lg" :style="getIconStyle(cat.active)">{{ cat.icon }}</span>
                  {{ cat.name }}
                </button>
              </div>
            </div>
            <!-- Note Field -->
            <div class="space-y-2">
              <label class="font-label text-[10px] font-bold uppercase tracking-widest text-outline ml-1">Ghi chú (Tùy chọn)</label>
              <textarea class="w-full bg-surface-container-low border-none rounded-2xl p-4 font-body text-sm text-on-surface focus:ring-4 focus:ring-primary/10 transition-all outline-none resize-none" placeholder="Ăn trưa cùng nhóm kỹ thuật..." rows="3"></textarea>
            </div>
            <!-- CTA Row -->
            <div class="flex gap-4 pt-4">
              <button @click="$router.back()" class="flex-1 py-4 rounded-2xl font-headline font-bold text-primary bg-surface-container-high hover:bg-surface-variant active:scale-95 duration-200 transition-all" type="button">
                Sửa
              </button>
              <button @click="$router.push('/')" class="flex-[2] py-4 rounded-2xl font-headline font-bold text-white bg-gradient-to-br from-primary to-primary-container shadow-xl shadow-primary/30 active:scale-95 duration-200 transition-all" type="submit">
                Xác nhận
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const categories = [
  { name: 'Ăn uống', icon: 'restaurant', active: true },
  { name: 'Đồ uống', icon: 'local_bar', active: false },
  { name: 'Di chuyển', icon: 'directions_car', active: false },
  { name: 'Khác', icon: 'grid_view', active: false },
];

const getIconStyle = (active: boolean) => {
  return {
    fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0"
  };
};
</script>

<style scoped>
.text-primary { color: #3d4ad8; }
.bg-primary-container { background-color: #5865f2; }
.text-on-primary-container { color: #ffffff; }
.bg-surface-container-low { background-color: #f1f4fa; }
.bg-surface-container-lowest { background-color: #ffffff; }
.bg-surface-container-high { background-color: #e5e8ef; }
.text-on-surface { color: #181c21; }
.text-outline { color: #767686; }
.text-error { color: #ba1a1a; }
.text-secondary { color: #545994; }
</style>
