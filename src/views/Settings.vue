<template>
  <div class="bg-surface text-on-surface font-body antialiased">
    <!-- TopAppBar -->
    <header class="w-full top-0 sticky z-50 bg-[#f7f9ff] dark:bg-slate-900">
      <div class="flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
        <div class="flex items-center gap-4">
          <button @click="$router.back()" class="text-[#5865f2] hover:bg-[#f1f4fa] p-2 rounded-xl transition-colors active:scale-95 duration-200">
            <span class="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 class="font-['Manrope'] font-bold text-xl tracking-tight text-[#181c21]">Cài đặt</h1>
        </div>
        <div class="flex items-center gap-2">
          <button class="text-[#5865f2] hover:bg-[#f1f4fa] p-2 rounded-xl transition-colors active:scale-95 duration-200">
            <span class="material-symbols-outlined">search</span>
          </button>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-6 pt-8 pb-32">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
        <!-- Left Column -->
        <div class="md:col-span-4 space-y-8">
          <section class="bg-surface-container-lowest p-8 rounded-[24px] shadow-[0_4px_24px_rgba(24,28,33,0.02)]">
            <div class="flex flex-col items-center text-center">
              <div class="w-24 h-24 rounded-full bg-primary-container/10 flex items-center justify-center mb-4 relative">
                <span class="material-symbols-outlined text-primary text-4xl">person</span>
                <div class="absolute bottom-0 right-0 bg-primary w-8 h-8 rounded-full border-4 border-surface-container-lowest flex items-center justify-center">
                  <span class="material-symbols-outlined text-white text-xs">edit</span>
                </div>
              </div>
              <h2 class="font-headline font-bold text-2xl text-on-surface mb-1">Khách</h2>
              <p class="text-on-surface-variant text-sm mb-6">Đồng bộ dữ liệu của bạn trên các thiết bị</p>
              <button class="w-full bg-gradient-to-br from-primary to-primary-container text-white font-semibold py-4 px-6 rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-all shadow-lg shadow-primary/20">
                <span class="material-symbols-outlined text-xl">login</span>
                Đăng nhập với Google
              </button>
            </div>
          </section>

          <section class="bg-surface-container-low p-6 rounded-[24px]">
            <div class="flex items-center justify-between mb-2">
              <span class="font-headline font-bold text-on-surface">The Ledger</span>
              <span class="text-xs font-bold text-primary px-3 py-1 bg-primary/10 rounded-full">PRO</span>
            </div>
            <p class="text-sm text-on-surface-variant">Phiên bản 2.4.0 (Build 1024)</p>
            <div class="mt-4 pt-4 border-t border-outline-variant/10 flex flex-col gap-2">
              <a class="text-xs text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2" href="#">
                <span class="material-symbols-outlined text-sm">verified_user</span> Chính sách bảo mật
              </a>
              <a class="text-xs text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2" href="#">
                <span class="material-symbols-outlined text-sm">description</span> Điều khoản dịch vụ
              </a>
            </div>
          </section>
        </div>

        <!-- Right Column -->
        <div class="md:col-span-8 space-y-8">
          <section class="space-y-4">
            <h3 class="font-headline font-bold text-lg text-on-surface px-2">Tùy chỉnh</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="bg-surface-container-lowest p-6 rounded-[24px] hover:bg-surface-container transition-colors group">
                <div class="flex items-start justify-between mb-4">
                  <div class="bg-primary-container/10 p-3 rounded-xl">
                    <span class="material-symbols-outlined text-primary">payments</span>
                  </div>
                  <span class="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">arrow_forward_ios</span>
                </div>
                <h4 class="font-headline font-bold text-on-surface">Tiền tệ</h4>
                <p class="text-sm text-primary font-semibold mt-1">Việt Nam Đồng (VND)</p>
              </div>
              <div class="bg-surface-container-lowest p-6 rounded-[24px] hover:bg-surface-container transition-colors group">
                <div class="flex items-start justify-between mb-4">
                  <div class="bg-secondary-container/20 p-3 rounded-xl">
                    <span class="material-symbols-outlined text-secondary">format_list_numbered</span>
                  </div>
                  <span class="material-symbols-outlined text-outline-variant group-hover:text-secondary transition-colors">arrow_forward_ios</span>
                </div>
                <h4 class="font-headline font-bold text-on-surface">Định dạng phân cách</h4>
                <p class="text-sm text-on-surface-variant mt-1">Dấu phẩy (1,000,000)</p>
              </div>
            </div>
          </section>

          <section class="space-y-4">
            <h3 class="font-headline font-bold text-lg text-on-surface px-2">Trí tuệ nhân tạo</h3>
            <div class="bg-gradient-to-br from-primary-container/5 to-secondary-container/5 bg-surface-container-lowest p-1 rounded-[24px]">
              <div class="bg-surface-container-lowest p-8 rounded-[23px] flex items-center justify-between">
                <div class="flex items-center gap-6">
                  <div class="w-14 h-14 bg-gradient-to-tr from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
                    <span class="material-symbols-outlined text-white text-3xl" style="font-variation-settings: 'FILL' 1;">auto_awesome</span>
                  </div>
                  <div>
                    <h4 class="font-headline font-bold text-xl text-on-surface">Phân tích AI thông minh</h4>
                    <p class="text-sm text-on-surface-variant max-w-xs">Tự động phân loại giao dịch từ ảnh chụp màn hình và thông báo SMS.</p>
                  </div>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input checked type="checkbox" class="sr-only peer">
                  <div class="w-14 h-8 bg-surface-container-high peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </section>

          <section class="space-y-4">
            <h3 class="font-headline font-bold text-lg text-on-surface px-2">Quản lý dữ liệu</h3>
            <div class="bg-surface-container-lowest rounded-[24px] overflow-hidden">
              <button class="w-full flex items-center justify-between p-6 hover:bg-surface-container-low transition-all group border-b border-surface-container">
                <div class="flex items-center gap-4">
                  <div class="text-primary group-hover:scale-110 transition-transform">
                    <span class="material-symbols-outlined">upload_file</span>
                  </div>
                  <span class="font-medium text-on-surface">Xuất báo cáo CSV</span>
                </div>
                <span class="text-xs font-bold text-on-surface-variant bg-surface-container-high px-2 py-1 rounded">JSON/CSV</span>
              </button>
              <button class="w-full flex items-center justify-between p-6 hover:bg-error/5 transition-all group">
                <div class="flex items-center gap-4">
                  <div class="text-error group-hover:animate-pulse">
                    <span class="material-symbols-outlined">delete_sweep</span>
                  </div>
                  <span class="font-medium text-error">Xóa toàn bộ dữ liệu máy</span>
                </div>
                <span class="text-xs text-error font-semibold opacity-0 group-hover:opacity-100 transition-opacity">Không thể hoàn tác</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.text-primary { color: #3d4ad8; }
.bg-primary { background-color: #3d4ad8; }
.bg-primary-container { background-color: #5865f2; }
.bg-secondary-container { background-color: #b7bcfe; }
.text-secondary { color: #545994; }
.bg-surface-container-lowest { background-color: #ffffff; }
.bg-surface-container-low { background-color: #f1f4fa; }
.bg-surface-container-high { background-color: #e5e8ef; }
.bg-surface-container { background-color: #ebeef5; }
.text-on-surface { color: #181c21; }
.text-on-surface-variant { color: #454655; }
.text-outline-variant { color: #c6c5d7; }
.text-error { color: #ba1a1a; }
</style>
