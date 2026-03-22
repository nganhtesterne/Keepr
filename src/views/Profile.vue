<template>
  <div class="bg-surface text-on-surface antialiased min-h-screen pb-32">
    <!-- TopAppBar -->
    <header class="fixed top-0 w-full z-50 bg-[#f7f9ff]/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(24,28,33,0.04)]">
      <div class="flex items-center justify-between px-6 py-4 w-full">
        <div class="flex items-center gap-4">
          <button class="p-2 hover:bg-[#f1f4fa] transition-colors active:scale-95 duration-200 rounded-full text-[#181c21]/60">
            <span class="material-symbols-outlined">menu</span>
          </button>
          <h1 class="font-['Manrope'] font-black text-[#181c21] text-xl tracking-tight">Ledger</h1>
        </div>
        <button class="p-2 hover:bg-[#f1f4fa] transition-colors active:scale-95 duration-200 rounded-full text-[#3d4ad8]">
          <span class="material-symbols-outlined">calendar_today</span>
        </button>
      </div>
    </header>

    <main class="pt-24 px-6 max-w-5xl mx-auto space-y-8">
      <!-- Profile Hero Section -->
      <section class="flex flex-col md:flex-row items-center md:items-start gap-8 bg-surface-container-lowest p-8 rounded-[32px] shadow-[0_8px_32px_rgba(24,28,33,0.02)]">
        <div class="relative group">
          <div class="w-32 h-32 rounded-[28px] overflow-hidden bg-primary-container/10 flex items-center justify-center border-4 border-surface">
            <img alt="Ảnh đại diện người dùng" class="w-full h-full object-cover" src="https://picsum.photos/seed/user/200/200" />
          </div>
          <button class="absolute -bottom-2 -right-2 bg-primary text-on-primary p-2 rounded-xl shadow-lg active:scale-90 transition-transform">
            <span class="material-symbols-outlined text-sm">edit</span>
          </button>
        </div>
        <div class="flex-1 text-center md:text-left space-y-2">
          <h2 class="font-headline font-extrabold text-3xl text-on-surface">Julian Sterling</h2>
          <p class="text-on-surface-variant font-medium">julian.sterling@ledger.io</p>
          <div class="flex flex-wrap justify-center md:justify-start gap-3 pt-2">
            <span class="inline-flex items-center gap-1.5 px-4 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider">
              <span class="material-symbols-outlined text-base" style="font-variation-settings: 'FILL' 1;">verified</span>
              Thành viên Premium
            </span>
            <span class="inline-flex items-center gap-1.5 px-4 py-1.5 bg-surface-container-high text-on-surface-variant rounded-full text-xs font-bold uppercase tracking-wider">
              Tham gia từ 2023
            </span>
          </div>
        </div>
        <div class="w-full md:w-auto">
          <button @click="$router.push('/settings')" class="w-full md:w-auto px-8 py-4 bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-xl font-bold shadow-lg shadow-primary/20 active:scale-95 transition-all">
            Quản lý gói đăng ký
          </button>
        </div>
      </section>

      <!-- Stats Bento Grid -->
      <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="bg-surface-container-low p-6 rounded-[24px] flex flex-col justify-between group hover:bg-surface-container-high transition-colors">
          <div class="flex items-center justify-between mb-4">
            <span class="p-3 bg-surface-container-lowest text-primary rounded-2xl">
              <span class="material-symbols-outlined">calendar_month</span>
            </span>
          </div>
          <div>
            <p class="text-on-surface-variant font-semibold text-xs uppercase tracking-widest mb-1">Số ngày theo dõi</p>
            <p class="font-headline font-extrabold text-4xl text-on-surface">412</p>
          </div>
        </div>
        <div class="bg-surface-container-low p-6 rounded-[24px] flex flex-col justify-between group hover:bg-surface-container-high transition-colors">
          <div class="flex items-center justify-between mb-4">
            <span class="p-3 bg-surface-container-lowest text-tertiary rounded-2xl">
              <span class="material-symbols-outlined">history_edu</span>
            </span>
          </div>
          <div>
            <p class="text-on-surface-variant font-semibold text-xs uppercase tracking-widest mb-1">Tổng số mục nhập</p>
            <p class="font-headline font-extrabold text-4xl text-on-surface">2,841</p>
          </div>
        </div>
        <div class="bg-surface-container-low p-6 rounded-[24px] flex flex-col justify-between group hover:bg-surface-container-high transition-colors">
          <div class="flex items-center justify-between mb-4">
            <span class="p-3 bg-surface-container-lowest text-secondary rounded-2xl">
              <span class="material-symbols-outlined">star</span>
            </span>
            <span class="px-3 py-1 bg-secondary/10 text-secondary text-[10px] font-bold rounded-full uppercase tracking-tighter">Hạng cao</span>
          </div>
          <div>
            <p class="text-on-surface-variant font-semibold text-xs uppercase tracking-widest mb-1">Danh mục yêu thích</p>
            <p class="font-headline font-extrabold text-4xl text-on-surface">Lối sống</p>
          </div>
        </div>
      </section>

      <!-- Settings & Account -->
      <section class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Security & Settings -->
        <div class="space-y-4">
          <h3 class="font-headline font-bold text-xl px-2">Cài đặt tài khoản</h3>
          <div class="bg-surface-container-lowest rounded-[28px] overflow-hidden p-2">
            <button class="w-full flex items-center gap-4 p-4 hover:bg-surface-container-low transition-colors rounded-2xl group">
              <span class="w-12 h-12 flex items-center justify-center bg-surface-container text-on-surface-variant rounded-xl group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <span class="material-symbols-outlined">person_outline</span>
              </span>
              <div class="flex-1 text-left">
                <p class="font-bold text-on-surface">Thông tin cá nhân</p>
                <p class="text-sm text-on-surface-variant">Tên, email và các mạng xã hội đã kết nối</p>
              </div>
              <span class="material-symbols-outlined text-on-surface-variant/40">chevron_right</span>
            </button>
            <button class="w-full flex items-center gap-4 p-4 hover:bg-surface-container-low transition-colors rounded-2xl group">
              <span class="w-12 h-12 flex items-center justify-center bg-surface-container text-on-surface-variant rounded-xl group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <span class="material-symbols-outlined">security</span>
              </span>
              <div class="flex-1 text-left">
                <p class="font-bold text-on-surface">Bảo mật</p>
                <p class="text-sm text-on-surface-variant">Mật khẩu, 2FA và sinh trắc học</p>
              </div>
              <span class="material-symbols-outlined text-on-surface-variant/40">chevron_right</span>
            </button>
          </div>
        </div>
        <!-- Preferences -->
        <div class="space-y-4">
          <h3 class="font-headline font-bold text-xl px-2">Tùy chỉnh ứng dụng</h3>
          <div class="bg-surface-container-lowest rounded-[28px] overflow-hidden p-2">
            <button class="w-full flex items-center gap-4 p-4 hover:bg-surface-container-low transition-colors rounded-2xl group">
              <span class="w-12 h-12 flex items-center justify-center bg-surface-container text-on-surface-variant rounded-xl group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <span class="material-symbols-outlined">palette</span>
              </span>
              <div class="flex-1 text-left">
                <p class="font-bold text-on-surface">Giao diện</p>
                <p class="text-sm text-on-surface-variant">Chủ đề, màu sắc và khả năng tiếp cận</p>
              </div>
              <span class="material-symbols-outlined text-on-surface-variant/40">chevron_right</span>
            </button>
            <button class="w-full flex items-center gap-4 p-4 hover:bg-error/5 text-error transition-colors rounded-2xl group">
              <span class="w-12 h-12 flex items-center justify-center bg-error/10 text-error rounded-xl group-hover:bg-error/20 transition-colors">
                <span class="material-symbols-outlined">logout</span>
              </span>
              <div class="flex-1 text-left">
                <p class="font-bold">Đăng xuất</p>
                <p class="text-sm opacity-70">Ngắt kết nối khỏi thiết bị này</p>
              </div>
              <span class="material-symbols-outlined opacity-40">chevron_right</span>
            </button>
          </div>
        </div>
      </section>
    </main>

    <!-- BottomNavBar -->
    <nav class="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-4 bg-white/80 backdrop-blur-2xl shadow-[0_-8px_48px_rgba(24,28,33,0.06)] rounded-t-[32px]">
      <router-link to="/" class="flex flex-col items-center gap-1 text-[#181c21]/40 px-4 py-2 hover:opacity-80 transition-opacity active:scale-90 duration-300 ease-out">
        <span class="material-symbols-outlined">account_balance_wallet</span>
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
      <router-link to="/profile" class="flex flex-col items-center gap-1 text-[#5865f2] bg-[#5865f2]/10 rounded-2xl px-4 py-2 active:scale-90 duration-300 ease-out">
        <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">person</span>
        <span class="font-['Inter'] text-[10px] font-semibold uppercase tracking-wider">Cá nhân</span>
      </router-link>
    </nav>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.text-primary { color: #3d4ad8; }
.bg-primary { background-color: #3d4ad8; }
.text-on-primary { color: #ffffff; }
.bg-surface-container-lowest { background-color: #ffffff; }
.bg-surface-container-low { background-color: #f1f4fa; }
.bg-surface-container-high { background-color: #e5e8ef; }
.bg-surface-container { background-color: #ebeef5; }
.text-on-surface { color: #181c21; }
.text-on-surface-variant { color: #454655; }
.text-tertiary { color: #954700; }
.text-secondary { color: #545994; }
.text-error { color: #ba1a1a; }
.bg-primary-container { background-color: #5865f2; }
</style>
