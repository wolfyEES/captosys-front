<template>
  <q-dialog v-model="dialog">
    <q-card style="width: 700px; max-width: 95vw">
      <q-card-section class="row items-center">
        <div class="text-h6">
          {{ isEdit ? 'Editar Slider' : 'Nuevo Slider' }}
        </div>

        <q-space />

        <q-btn flat round dense icon="close" v-close-popup />
      </q-card-section>

      <q-separator />

      <q-card-section>
        <q-form ref="formRef" @submit.prevent="save" class="row q-col-gutter-md">
          <div class="col-12">
            <q-input
              v-model="form.title"
              label="Título"
              outlined
              :rules="[(v) => !!v || 'Campo requerido']"
            />
          </div>

          <div class="col-12">
            <q-input v-model="form.subtitle" label="Subtítulo" outlined />
          </div>

          <div class="col-12">
            <q-input v-model="form.description" label="Descripción" outlined type="textarea" />
          </div>

          <div class="col-md-6 col-12">
            <q-select
              v-model="form.type"
              label="Tipo"
              outlined
              emit-value
              map-options
              :options="[
                {
                  label: 'Imagen',
                  value: 'image',
                },
                {
                  label: 'Video',
                  value: 'video',
                },
              ]"
            />
          </div>

          <div class="col-md-6 col-12">
            <q-select
              v-model="form.status"
              label="Estado"
              outlined
              emit-value
              map-options
              :options="[
                {
                  label: 'Activo',
                  value: 'active',
                },
                {
                  label: 'Inactivo',
                  value: 'inactive',
                },
              ]"
            />
          </div>

          <div class="col-md-6 col-12">
            <q-input
              v-model.number="form.opacity"
              type="number"
              outlined
              label="Opacidad"
              min="0"
              max="1"
              step="0.1"
            />
          </div>

          <div class="col-md-6 col-12">
            <q-input v-model.number="form.sort_order" type="number" outlined label="Orden" />
          </div>

          <div class="col-12">
            <q-file
              v-model="form.file"
              outlined
              label="Archivo"
              :accept="form.type === 'video' ? 'video/*' : 'image/*'"
            />
          </div>

          <div v-if="preview" class="col-12">
            <q-img v-if="form.type === 'image'" :src="preview" height="220px" fit="cover" />

            <video v-else :src="preview" controls style="width: 100%; max-height: 250px" />
          </div>
        </q-form>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right">
        <q-btn flat label="Cancelar" v-close-popup />

        <q-btn color="primary" label="Guardar" :loading="loading" @click="save" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { api } from 'src/boot/axios';
import { useUiStore } from 'src/stores/ui.store';

const ui = useUiStore();

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  slider: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits(['update:modelValue', 'saved']);

const loading = ref(false);

const formRef = ref();

const form = ref({
  id: null as number | null,
  title: '',
  subtitle: '',
  description: '',
  type: 'image',
  opacity: 1,
  status: 'active',
  sort_order: 1,
  file: null as File | null,
});

const dialog = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
});

const isEdit = computed(() => !!form.value.id);

const preview = ref('');

watch(
  () => props.slider,
  (value) => {
    if (!value) {
      form.value = {
        id: null,
        title: '',
        subtitle: '',
        description: '',
        type: 'image',
        opacity: 1,
        status: 'active',
        sort_order: 1,
        file: null,
      };

      preview.value = '';

      return;
    }

    form.value = {
      id: value.id,
      title: value.title ?? '',
      subtitle: value.subtitle ?? '',
      description: value.description ?? '',
      type: value.type ?? 'image',
      opacity: Number(value.opacity ?? 1),
      status: value.status ?? 'active',
      sort_order: Number(value.sort_order ?? 1),
      file: null,
    };

    preview.value = value.file_path ? `http://127.0.0.1:8000/storage/${value.file_path}` : '';
  },
  {
    immediate: true,
  },
);

watch(
  () => form.value.file,
  (file) => {
    if (!file) return;

    preview.value = URL.createObjectURL(file);
  },
);

const save = async () => {
  const valid = await formRef.value.validate();

  if (!valid) return;

  loading.value = true;

  try {
    const fd = new FormData();

    fd.append('title', form.value.title);

    fd.append('subtitle', form.value.subtitle || '');

    fd.append('description', form.value.description || '');

    fd.append('type', form.value.type);

    fd.append('opacity', String(form.value.opacity));

    fd.append('status', form.value.status);

    fd.append('sort_order', String(form.value.sort_order));

    if (form.value.file) {
      fd.append('file', form.value.file);
    }

    if (isEdit.value) {
      fd.append('_method', 'PUT');

      await api.post(`/sliders/${form.value.id}`, fd);
    } else {
      await api.post('/sliders', fd);
    }

    ui.success('Slider guardado correctamente');

    emit('saved');

    dialog.value = false;
  } catch {
    ui.error('No fue posible guardar');
  } finally {
    loading.value = false;
  }
};
</script>
