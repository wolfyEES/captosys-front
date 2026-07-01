<template>
  <q-page class="q-pa-lg">
    <div class="row items-center justify-between q-mb-lg">
      <div>
        <div class="text-h4 text-weight-bold">Sliders</div>

        <div class="text-grey-7">Administración de sliders</div>
      </div>

      <q-btn color="primary" icon="add" label="Nuevo Slider" @click="openCreate" />
    </div>

    <q-card flat bordered>
      <q-card-section>
        <div class="row q-col-gutter-md">
          <div class="col-md-4 col-12">
            <q-input
              v-model="filters.search"
              outlined
              dense
              debounce="500"
              label="Buscar"
              @update:model-value="loadData"
            >
              <template #prepend>
                <q-icon name="search" />
              </template>
            </q-input>
          </div>

          <div class="col-md-3 col-12">
            <q-select
              v-model="filters.status"
              outlined
              dense
              clearable
              emit-value
              map-options
              label="Estado"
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
              @update:model-value="loadData"
            />
          </div>

          <div class="col-md-3 col-12">
            <q-select
              v-model="filters.type"
              outlined
              dense
              clearable
              emit-value
              map-options
              label="Tipo"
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
              @update:model-value="loadData"
            />
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-table :rows="rows" :columns="columns" row-key="id" :loading="loading" flat hide-pagination>
        <template #body-cell-file="props">
          <q-td>
            <q-avatar square size="70px">
              <img v-if="props.row.type === 'image'" :src="fileUrl(props.row.file_path)" />

              <q-icon v-else name="movie" size="40px" />
            </q-avatar>
          </q-td>
        </template>

        <template #body-cell-status="props">
          <q-td>
            <q-chip
              :color="props.row.status === 'active' ? 'positive' : 'negative'"
              text-color="white"
            >
              {{ props.row.status }}
            </q-chip>
          </q-td>
        </template>

        <template #body-cell-actions="props">
          <q-td>
            <q-btn flat round color="primary" icon="edit" @click="openEdit(props.row)" />

            <q-btn flat round color="negative" icon="delete" @click="remove(props.row)" />
          </q-td>
        </template>
      </q-table>

      <q-separator />

      <q-card-section class="row justify-end">
        <q-pagination
          v-model="pagination.page"
          :max="pagination.lastPage"
          @update:model-value="loadData"
        />
      </q-card-section>
    </q-card>

    <SliderDialog v-model="dialog" :slider="selected" @saved="loadData" />
  </q-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { api } from 'src/boot/axios';
import { useUiStore } from 'src/stores/ui.store';
import { useQuasar } from 'quasar';
import SliderDialog from 'src/components/sliders/SliderDialog.vue';
import type { QTableProps } from 'quasar';

const columns = [
  {
    name: 'file',
    label: 'Archivo',
    field: 'file_path',
    align: 'left',
  },
  {
    name: 'title',
    label: 'Título',
    field: 'title',
    align: 'left',
  },
  {
    name: 'type',
    label: 'Tipo',
    field: 'type',
    align: 'center',
  },
  {
    name: 'opacity',
    label: 'Opacidad',
    field: 'opacity',
    align: 'center',
  },
  {
    name: 'sort_order',
    label: 'Orden',
    field: 'sort_order',
    align: 'center',
  },
  {
    name: 'status',
    label: 'Estado',
    field: 'status',
    align: 'center',
  },
  {
    name: 'actions',
    label: 'Acciones',
    field: 'actions',
    align: 'center',
  },
] as QTableProps['columns'];

const ui = useUiStore();
const $q = useQuasar();

const loading = ref(false);

const dialog = ref(false);

interface Slider {
  id?: number;
  title?: string;
  subtitle?: string;
  description?: string;
  file_path?: string;
  type?: 'image' | 'video';
  opacity?: number;
  status?: 'active' | 'inactive';
  sort_order?: number;
}

const selected = ref<Slider>({});
const rows = ref([]);

const filters = ref({
  search: '',
  status: null,
  type: null,
});

const pagination = ref({
  page: 1,
  lastPage: 1,
});

const fileUrl = (path: string) => {
  return `http://127.0.0.1:8000/storage/${path}`;
};

const loadData = async () => {
  loading.value = true;

  try {
    const { data } = await api.get('/sliders', {
      params: {
        page: pagination.value.page,
        search: filters.value.search,
        status: filters.value.status,
        type: filters.value.type,
      },
    });

    rows.value = data.data.data;

    pagination.value.page = data.data.current_page;

    pagination.value.lastPage = data.data.last_page;
  } catch {
    ui.error('No fue posible cargar los sliders');
  } finally {
    loading.value = false;
  }
};

const openCreate = () => {
  selected.value = {};
  dialog.value = true;
};

const openEdit = (row: Slider) => {
  selected.value = row;

  dialog.value = true;
};
const deleteSlider = async (row: Slider) => {
  try {
    await api.delete(`/sliders/${row.id}`);

    ui.success('Slider eliminado');

    await loadData();
  } catch {
    ui.error('No fue posible eliminar');
  }
};

const remove = (row: Slider) => {
  $q.dialog({
    title: 'Confirmar',
    message: '¿Deseas eliminar este slider?',
    cancel: true,
    persistent: true,
  }).onOk(() => {
    void deleteSlider(row);
  });
};
onMounted(() => {
  void loadData();
});
</script>
