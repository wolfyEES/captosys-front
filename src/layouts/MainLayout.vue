<template>
  <q-layout view="hHh Lpr lFf" class="ml-root">
    <!-- ══════════════════════════════════════
         SIDEBAR
    ══════════════════════════════════════ -->
    <q-drawer v-model="leftDrawerOpen" show-if-above :width="264" class="ml-drawer">
      <!-- LOGO -->
      <div class="ml-logo">
        <div class="ml-logo-icon">
          <q-icon name="sports_martial_arts" size="20px" color="white" />
        </div>
        <div>
          <div class="ml-logo-name">Administrador web</div>
          <div class="ml-logo-hint">Gestión web</div>
        </div>
      </div>

      <div class="ml-sep" />

      <!-- NAV -->
      <q-scroll-area style="height: calc(100% - 198px)">
        <!-- General -->
        <div class="ml-group">
          <div class="ml-group-label">General</div>
          <q-item clickable v-ripple to="/dashboard" class="ml-item" active-class="ml-item-active">
            <q-item-section avatar><q-icon name="dashboard" size="18px" /></q-item-section>
            <q-item-section>Dashboard</q-item-section>
          </q-item>
        </div>

        <!-- Administración -->
        <div class="ml-group">
          <div class="ml-group-label">Administración</div>
          <q-item
            clickable
            v-ripple
            to="/web/sliders"
            class="ml-item"
            active-class="ml-item-active"
          >
            <q-item-section avatar><q-icon name="sliders" size="18px" /></q-item-section>
            <q-item-section>Sliders</q-item-section>
          </q-item>
          <q-item clickable v-ripple class="ml-item" active-class="ml-item-active">
            <q-item-section avatar><q-icon name="groups" size="18px" /></q-item-section>
            <q-item-section>Servicios y Productos</q-item-section>
          </q-item>
          <q-item clickable v-ripple class="ml-item" active-class="ml-item-active">
            <q-item-section avatar><q-icon name="sports" size="18px" /></q-item-section>
            <q-item-section>Contacto</q-item-section>
          </q-item>
          <q-item clickable v-ripple class="ml-item" active-class="ml-item-active">
            <q-item-section avatar><q-icon name="payments" size="18px" /></q-item-section>
            <q-item-section>Blog</q-item-section>
          </q-item>
          <q-item clickable v-ripple class="ml-item" active-class="ml-item-active">
            <q-item-section avatar><q-icon name="receipt_long" size="18px" /></q-item-section>
            <q-item-section>Clientes</q-item-section>
          </q-item>
        </div>

        <!-- Analítica -->
        <div class="ml-group">
          <div class="ml-group-label">Analítica</div>
          <q-item clickable v-ripple class="ml-item" active-class="ml-item-active">
            <q-item-section avatar><q-icon name="bar_chart" size="18px" /></q-item-section>
            <q-item-section>Reportes</q-item-section>
          </q-item>
          <q-item clickable v-ripple class="ml-item" active-class="ml-item-active">
            <q-item-section avatar><q-icon name="analytics" size="18px" /></q-item-section>
            <q-item-section>Estadísticas</q-item-section>
          </q-item>
        </div>
      </q-scroll-area>

      <!-- USER -->
      <div class="ml-user">
        <div class="ml-user-av">{{ auth.user?.name?.charAt(0) }}</div>
        <div class="ml-user-info">
          <div class="ml-user-name">{{ auth.user?.name }}</div>
          <div class="ml-user-role">
            {{ auth.user?.roles?.[0]?.name || 'Sin rol' }}
          </div>
        </div>
        <q-btn flat round dense icon="logout" class="ml-logout" @click="logout">
          <q-tooltip>Cerrar sesión</q-tooltip>
        </q-btn>
      </div>
    </q-drawer>

    <!-- ══════════════════════════════════════
         HEADER
    ══════════════════════════════════════ -->
    <q-header class="ml-header">
      <q-toolbar class="ml-toolbar">
        <q-btn
          flat
          dense
          round
          icon="menu"
          class="lt-md tw-text-white tw-mr-3"
          @click="leftDrawerOpen = !leftDrawerOpen"
        />

        <div>
          <div class="ml-header-eye">Panel administrativo</div>
        </div>

        <q-space />

        <div class="tw-flex tw-items-center tw-gap-1">
          <q-btn flat round class="ml-hbtn">
            <q-icon name="search" size="20px" />
          </q-btn>

          <div class="tw-relative">
            <q-btn flat round class="ml-hbtn">
              <q-icon name="notifications_none" size="20px" />
            </q-btn>
            <span class="ml-dot" />
          </div>

          <q-btn flat round class="ml-hbtn">
            <q-icon name="tune" size="20px" />
          </q-btn>

          <div class="ml-hav">{{ auth.user?.name?.charAt(0) }}</div>
        </div>
      </q-toolbar>
    </q-header>

    <!-- CONTENT -->
    <q-page-container class="ml-content">
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from 'src/stores/auth.store';

const auth = useAuthStore();
const router = useRouter();
const leftDrawerOpen = ref(true);

const logout = async () => {
  await auth.logout();
  await router.push('/login');
};
</script>

<style scoped>
/* ══════════════════════════════════════════════
   SIDEBAR — oscuro premium, igual que el login
══════════════════════════════════════════════ */

/* El drawer de Quasar tiene su propio background, lo pisamos */
:deep(.q-drawer) {
  background: #0d0f14 !important;
  border-right: 1px solid rgba(255, 255, 255, 0.07) !important;
}

/* Scroll area transparente */
:deep(.q-scrollarea__content) {
  padding: 0 !important;
}

/* ── Logo ─────────────────────────────────────── */
.ml-logo {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 26px 20px 20px;
}

.ml-logo-icon {
  width: 44px;
  height: 44px;
  border-radius: 13px;
  background: linear-gradient(135deg, #2563eb, #3b82f6);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 20px rgba(37, 99, 235, 0.35);
  flex-shrink: 0;
}

.ml-logo-name {
  font-family: Georgia, serif;
  font-size: 17px;
  font-style: italic;
  color: #ffffff;
  letter-spacing: -0.01em;
  line-height: 1.2;
}

.ml-logo-hint {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.35);
  margin-top: 3px;
}

/* ── Separador ────────────────────────────────── */
.ml-sep {
  height: 1px;
  background: rgba(255, 255, 255, 0.07);
  margin: 0 18px 12px;
}

/* ── Grupos de menú ───────────────────────────── */
.ml-group {
  padding: 0 10px;
  margin-bottom: 6px;
}

.ml-group-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.3);
  padding: 10px 8px 6px;
}

/* ── Items — Quasar q-item override ───────────── */
:deep(.ml-item) {
  min-height: 46px !important;
  border-radius: 11px !important;
  color: rgba(255, 255, 255, 0.6) !important;
  margin-bottom: 2px;
  font-size: 14px !important;
  font-weight: 500 !important;
  padding: 0 10px !important;
  transition:
    background 0.15s ease,
    color 0.15s ease !important;
}

/* HOVER — fondo azul translúcido, texto blanco nítido */
:deep(.ml-item:hover) {
  background: rgba(37, 99, 235, 0.18) !important;
  color: #ffffff !important;
}

:deep(.ml-item:hover .q-icon) {
  color: #60a5fa !important;
}

/* ACTIVO */
:deep(.ml-item-active) {
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.28), rgba(59, 130, 246, 0.16)) !important;
  color: #ffffff !important;
  border: 1px solid rgba(59, 130, 246, 0.25) !important;
}

:deep(.ml-item-active .q-icon) {
  color: #60a5fa !important;
}

/* Ícono por defecto */
:deep(.ml-item .q-icon) {
  color: rgba(255, 255, 255, 0.4) !important;
  transition: color 0.15s !important;
}

/* ── Usuario ──────────────────────────────────── */
.ml-user {
  position: absolute;
  bottom: 14px;
  left: 12px;
  right: 12px;
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 13px 14px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);
}

.ml-user-av {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: linear-gradient(135deg, #2563eb, #60a5fa);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 15px;
  color: #fff;
  flex-shrink: 0;
  box-shadow: 0 3px 10px rgba(37, 99, 235, 0.35);
}

.ml-user-info {
  flex: 1;
  min-width: 0;
}

.ml-user-name {
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ml-user-role {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.38);
  margin-top: 2px;
  text-transform: capitalize;
}

.ml-logout {
  color: rgba(255, 255, 255, 0.35) !important;
  transition:
    color 0.2s,
    background 0.2s !important;
}

.ml-logout:hover {
  color: #ffffff !important;
  background: rgba(255, 255, 255, 0.08) !important;
}

/* ══════════════════════════════════════════════
   HEADER
══════════════════════════════════════════════ */
:deep(.ml-header) {
  background: rgba(13, 15, 20, 0.92) !important;
  backdrop-filter: blur(16px) !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07) !important;
  box-shadow: none !important;
}

.ml-toolbar {
  height: 70px;
  padding: 0 24px;
}

.ml-header-eye {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #3b82f6;
  line-height: 1;
  margin-bottom: 4px;
}

.ml-header-title {
  font-family: Georgia, serif;
  font-size: 20px;
  font-style: italic;
  font-weight: 400;
  color: #ffffff;
  letter-spacing: -0.01em;
  line-height: 1.1;
}

/* Botones header */
.ml-hbtn {
  color: rgba(255, 255, 255, 0.5) !important;
  border-radius: 10px !important;
  transition:
    color 0.18s,
    background 0.18s !important;
}

.ml-hbtn:hover {
  color: #ffffff !important;
  background: rgba(255, 255, 255, 0.08) !important;
}

/* Dot notificación */
.ml-dot {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #3b82f6;
  border: 2px solid #0d0f14;
  pointer-events: none;
}

/* Avatar header */
.ml-hav {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, #2563eb, #3b82f6);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  color: #fff;
  margin-left: 8px;
  cursor: pointer;
  box-shadow: 0 3px 12px rgba(37, 99, 235, 0.3);
  transition: box-shadow 0.2s;
}

.ml-hav:hover {
  box-shadow: 0 5px 18px rgba(37, 99, 235, 0.45);
}

/* ══════════════════════════════════════════════
   CONTENIDO
══════════════════════════════════════════════ */
.ml-content {
  background: #f4f6fb !important;
  min-height: 100vh;
}
</style>
