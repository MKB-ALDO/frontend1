<template>
  <q-page class="q-pa-md">
    <div class="q-gutter-md">
      <div class="row items-center justify-between">
        <div class="text-h5">Dashboard</div>
        <q-btn color="primary" label="Refresh" @click="requestStore.fetchRequests" :loading="requestStore.loading" />
      </div>
      <q-input filled v-model="searchTerm" label="Search" class="q-mb-md" />

      <q-select filled v-model="selectedStatus" :options="statusOptions" label="Filter by Status" class="q-mb-md" />

      <div v-if="filteredRequests.length === 0">
        <q-banner class="bg-grey-2 text-grey-8">No requests found.</q-banner>
      </div>

      <div class="row q-col-gutter-md">
        <q-card v-for="req in paginatedRequests" :key="req.changeRequestNumber" class="my-card col-xs-12 col-sm-6 col-md-4" flat bordered>
          <q-card-section>
            <div class="text-subtitle1 text-bold">{{ req.changeRequestNumber }}</div>
            <div class="text-caption">Client: {{ req.clientName }}</div>
            <div class="text-caption">Requested by: {{ req.requestBy }}</div>
            <div class="text-caption">Status: <q-badge :color="statusColor(req.status)">{{ req.status }}</q-badge></div>
          </q-card-section>
          <q-separator />
          <q-card-actions align="right">
            <q-btn flat color="primary" label="View" />
          </q-card-actions>
        </q-card>
      </div>

      <div class="q-mt-lg flex justify-center">
        <q-pagination
          v-model="pagination.page"
          :max="pageCount"
          max-pages="10"
          boundary-numbers
        />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { onMounted, ref, computed, watch } from 'vue'
import { useRequestStore } from 'stores/requestStore'

const requestStore = useRequestStore()
const searchTerm = ref('')
const selectedStatus = ref('')

const pagination = ref({
  page: 1,
  rowsPerPage: 6,
})

onMounted(() => {
  requestStore.fetchRequests()
})

const statusOptions = [
  '',
  'Pending',
  'In Review',
  'Approved',
  'Rejected',
  'Implemented'
]

const statusColor = (status) => {
  switch (status) {
    case 'Pending': return 'orange'
    case 'In Review': return 'blue'
    case 'Approved': return 'green'
    case 'Rejected': return 'red'
    case 'Implemented': return 'teal'
    default: return 'grey'
  }
}

const filteredRequests = computed(() => {
  let results = requestStore.requests || []
  if (searchTerm.value) {
    results = results.filter(r =>
      r.changeRequestNumber.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
      r.clientName.toLowerCase().includes(searchTerm.value.toLowerCase())
    )
  }
  if (selectedStatus.value) {
    results = results.filter(r => r.status === selectedStatus.value)
  }
  return results
})

const paginatedRequests = computed(() => {
  const start = (pagination.value.page - 1) * pagination.value.rowsPerPage
  return filteredRequests.value.slice(start, start + pagination.value.rowsPerPage)
})

const pageCount = computed(() => {
  return Math.ceil(filteredRequests.value.length / pagination.value.rowsPerPage)
})
</script>

<style scoped>
.my-card {
  transition: box-shadow 0.3s ease;
}
.my-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
</style>
