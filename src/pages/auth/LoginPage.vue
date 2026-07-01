<template>
  <div class="login-root">
    <!-- ✦ PANEL IZQUIERDO -->
    <div class="brand-panel">
      <div class="brand-noise" />
      <div class="brand-glow" />

      <div class="brand-content">
        <div class="brand-mark">
          <img src="/logo.png" alt="logo" class="brand-logo" />
        </div>

        <div class="brand-text">
          <p class="brand-tagline">Sistema de gestión</p>
          <h1 class="brand-title">CAPTOSYS</h1>
          <div class="brand-rule" />
          <p class="brand-sub">Espacio de forma segura y eficiente.</p>
        </div>

        <div class="brand-footer">
          <span class="brand-badge">● Plataforma segura</span>
        </div>
      </div>
    </div>

    <!-- ✦ PANEL DERECHO -->
    <div class="form-panel">
      <div class="form-wrapper">
        <!-- Encabezado -->
        <div class="form-header">
          <p class="form-eyebrow">Bienvenido de vuelta</p>
          <h2 class="form-title">Iniciar sesión</h2>
        </div>

        <!-- Campos -->
        <div class="field-group">
          <div class="field-block">
            <label class="field-label">Correo electrónico</label>
            <q-input
              v-model="form.email"
              type="email"
              outlined
              dense
              hide-bottom-space
              placeholder="usuario@institución.edu"
              class="premium-input"
            />
          </div>

          <div class="field-block">
            <label class="field-label">Contraseña</label>
            <q-input
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              outlined
              dense
              hide-bottom-space
              placeholder="••••••••"
              class="premium-input"
            >
              <template #append>
                <q-icon
                  :name="showPassword ? 'visibility_off' : 'visibility'"
                  class="eye-icon"
                  @click="showPassword = !showPassword"
                />
              </template>
            </q-input>
          </div>
        </div>

        <!-- CTA -->
        <button
          class="login-btn"
          :class="{ loading: auth.loading }"
          :disabled="auth.loading"
          @click="handleLogin"
        >
          <span v-if="!auth.loading" class="btn-label">Entrar</span>
          <span v-else class="btn-spinner" />
        </button>

        <p class="form-footnote">
          ¿Problemas para acceder?
          <a href="#" class="footnote-link">Contacta soporte</a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from 'src/stores/auth.store';
import { useRouter } from 'vue-router';
import { useUiStore } from 'src/stores/ui.store';

const ui = useUiStore();
const auth = useAuthStore();
const router = useRouter();

const form = ref({ email: '', password: '' });
const showPassword = ref(false);

const handleLogin = async () => {
  try {
    await auth.login(form.value);

    ui.success('Bienvenido ');

    await router.push('/dashboard');
  } catch (err: unknown) {
    if (err instanceof Error) {
      if (err.message === 'Network Error') return;

      ui.error(err.message);
    } else {
      ui.error('Error al iniciar sesión');
    }
  }
};
</script>

<style scoped>
/* ─── Tokens ────────────────────────────────── */
:root {
  --ink: #0d0f14;
  --ink-soft: #4a4f5e;
  --ink-muted: #8a8f9e;
  --surface: #f7f8fa;
  --border: #e2e5ec;
  --accent: #2563eb;
  --accent-dark: #1d4ed8;
  --accent-glow: rgba(37, 99, 235, 0.18);
  --danger: #dc2626;
  --radius: 14px;
  --font-display: 'Georgia', 'Times New Roman', serif;
  --font-body: 'DM Sans', system-ui, sans-serif;
}

/* ─── Layout ─────────────────────────────────── */
.login-root {
  min-height: 100vh;
  display: flex;
  font-family: var(--font-body);
  background: var(--surface);
}

/* ─── Brand Panel ────────────────────────────── */
.brand-panel {
  display: none;
  position: relative;
  width: 45%;
  background: #0d0f14;
  overflow: hidden;
  flex-direction: column;
}

@media (min-width: 900px) {
  .brand-panel {
    display: flex;
  }
}

/* Textura de ruido sutil */
.brand-noise {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
  opacity: 0.6;
  pointer-events: none;
}

/* Resplandor de acento */
.brand-glow {
  position: absolute;
  bottom: -120px;
  left: -80px;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(37, 99, 235, 0.22) 0%, transparent 70%);
  pointer-events: none;
}

.brand-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  padding: 52px 48px;
}

.brand-logo {
  width: 44px;
  height: 44px;
  object-fit: contain;
  filter: brightness(0) invert(1);
  opacity: 0.9;
}

.brand-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 40px 0;
}

.brand-tagline {
  font-family: var(--font-body);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.4);
  margin: 0 0 10px;
}

.brand-title {
  font-family: var(--font-display);
  font-size: clamp(36px, 4vw, 52px);
  font-weight: 400;
  font-style: italic;
  color: #ffffff;
  margin: 0 0 28px;
  line-height: 1.1;
  letter-spacing: -0.01em;
}

.brand-rule {
  width: 36px;
  height: 1px;
  background: rgba(255, 255, 255, 0.25);
  margin-bottom: 24px;
}

.brand-sub {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.45);
  line-height: 1.7;
  max-width: 260px;
  margin: 0;
}

.brand-badge {
  font-size: 11px;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.3);
  font-weight: 500;
}

/* ─── Form Panel ─────────────────────────────── */
.form-panel {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 24px;
  background: var(--surface);
}

.form-wrapper {
  width: 100%;
  max-width: 400px;
}

/* Encabezado del formulario */
.form-header {
  margin-bottom: 40px;
}

.form-eyebrow {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--accent);
  margin: 0 0 10px;
}

.form-title {
  font-family: var(--font-display);
  font-size: 34px;
  font-weight: 400;
  color: var(--ink);
  margin: 0;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

/* Campos */
.field-group {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 32px;
}

.field-block {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.field-label {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--ink-soft);
  text-transform: uppercase;
}

/* Sobrescribe estilos de Quasar */
.premium-input :deep(.q-field__control) {
  border-radius: 10px !important;
  background: #ffffff !important;
  border: 1.5px solid var(--border) !important;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}

.premium-input :deep(.q-field__control:hover) {
  border-color: #b0bac8 !important;
}

.premium-input :deep(.q-field--focused .q-field__control) {
  border-color: var(--accent) !important;
  box-shadow: 0 0 0 3px var(--accent-glow) !important;
}

.premium-input :deep(.q-field__native),
.premium-input :deep(input) {
  font-family: var(--font-body) !important;
  font-size: 14.5px !important;
  color: var(--ink) !important;
}

.premium-input :deep(.q-field__native::placeholder),
.premium-input :deep(input::placeholder) {
  color: #b0b7c3 !important;
}

/* Icono ojo */
.eye-icon {
  color: var(--ink-muted);
  cursor: pointer;
  transition: color 0.2s;
  font-size: 18px;
}

.eye-icon:hover {
  color: var(--accent);
}

/* ─── Botón ──────────────────────────────────── */
.login-btn {
  width: 100%;
  height: 50px;
  border-radius: 10px;
  border: none;
  background: #2563eb;
  color: #ffffff;
  font-family: var(--font-body);
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: 0.03em;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    background 0.2s,
    transform 0.15s,
    box-shadow 0.2s;
  box-shadow: 0 4px 14px rgba(37, 99, 235, 0.3);
  position: relative;
  overflow: hidden;
}

.login-btn::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, transparent 60%);
  pointer-events: none;
}

.login-btn:hover:not(.loading) {
  background: #1d4ed8;
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(37, 99, 235, 0.38);
}

.login-btn:active:not(.loading) {
  transform: translateY(0);
  box-shadow: 0 2px 8px rgba(37, 99, 235, 0.25);
}

.login-btn.loading {
  opacity: 0.75;
  cursor: not-allowed;
}

/* Spinner */
.btn-spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ─── Error ──────────────────────────────────── */
.error-banner {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 16px;
  padding: 12px 14px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 8px;
  color: var(--danger);
  font-size: 13px;
  font-weight: 500;
}

/* ─── Nota al pie ────────────────────────────── */
.form-footnote {
  margin-top: 28px;
  text-align: center;
  font-size: 13px;
  color: var(--ink-muted);
}

.footnote-link {
  color: var(--accent);
  text-decoration: none;
  font-weight: 600;
  transition: opacity 0.2s;
}

.footnote-link:hover {
  opacity: 0.75;
}

/* ─── Transiciones ───────────────────────────── */
.fade-up-enter-active {
  animation: fadeUp 0.25s ease;
}

.fade-up-leave-active {
  animation: fadeUp 0.15s ease reverse;
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
