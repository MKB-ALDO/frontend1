<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container>
      <!-- Header Section -->
      <div class="dashboard-header q-px-lg q-pt-lg">
        <div class="row items-center">
          <div class="col">
            <div class="text-h4 text-weight-bold text-primary">Change Request Dashboard</div>
            <div class="text-subtitle1 text-grey-7">Welcome back, {{ userName }} • {{ currentDate }}</div>
          </div>
          <div class="col-auto">
            <q-btn
              v-if="userRole === 'Business Personnel'"
              label="New Request"
              icon="add"
              color="primary"
              unelevated
              class="q-px-md"
              @click="$router.push('/changeDetails')"
            />
          </div>
        </div>
        <q-separator class="q-my-md" color="primary" inset/>
      </div>

      <!-- Main Dashboard Content -->
      <div class="dashboard-content q-px-lg">
        <!-- Quick Stats Row -->
        <div class="row q-col-gutter-md q-mb-lg">
          <div class="col-xs-12 col-sm-6 col-md-3">
            <q-card class="metric-card bg-white text-dark" flat bordered style="border: 3px solid purple;">
              <q-card-section class="text-center">
                <q-icon name="description" size="lg" class="q-mb-sm"/>
                <div class="text-h6 text-purple">Total Requests</div>
                <div class="text-h3 q-mt-sm">{{ totalRequests }}</div>
                <q-linear-progress
                  :value="totalRequests/20"
                  color="white"
                  track-color="primary-3"
                  class="q-mt-md"
                />
              </q-card-section>
            </q-card>
          </div>

          <div class="col-xs-12 col-sm-6 col-md-3">
            <q-card class="metric-card bg-white text-dark" flat bordered style="border: 3px solid orange;">
              <q-card-section class="text-center">
                <q-icon name="hourglass_top" size="lg" class="q-mb-sm"/>
                <div class="text-h6 text-orange">In Review</div>
                <div class="text-h3  text-orange q-mt-sm">{{ inReviewRequests }}</div>
                <q-linear-progress
                  :value="inReviewRequests/totalRequests"
                  color="white"
                  track-color="orange-3"
                  class="q-mt-md"
                />
              </q-card-section>
            </q-card>
          </div>

          <div class="col-xs-12 col-sm-6 col-md-3">
            <q-card class="metric-card bg-white text-dark" flat bordered style="border: 3px solid greenyellow;">
              <q-card-section class="text-center">
                <q-icon name="check_circle" size="lg" class="q-mb-sm"/>
                <div class="text-h6">Approved</div>
                <div class="text-h3 q-mt-sm">{{ approvedRequests }}</div>
                <q-linear-progress
                  :value="approvedRequests/totalRequests"
                  color="white"
                  track-color="green-3"
                  class="q-mt-md"
                />
              </q-card-section>
            </q-card>
          </div>

          <div class="col-xs-12 col-sm-6 col-md-3">
            <q-card class="metric-card bg-white text-dark" flat bordered style="border: 3px solid deepskyblue;">
              <q-card-section class="text-center">
                <q-icon name="verified" size="lg" class="q-mb-sm"/>
                <div class="text-h6">Implemented</div>
                <div class="text-h3 q-mt-sm">{{ implementedRequests }}</div>
                <q-linear-progress
                  :value="implementedRequests/totalRequests"
                  color="white"
                  track-color="blue-3"
                  class="q-mt-md"
                />
              </q-card-section>
            </q-card>
          </div>
        </div>

        <!-- Two Column Layout -->
        <div class="row q-col-gutter-lg">
          <!-- Left Column -->
          <div class="col-md-8">
            <!-- Recent Activity -->
            <q-card flat bordered class="q-mb-lg">
              <q-card-section>
                <div class="text-h6 text-weight-medium">Recent Activity</div>
              </q-card-section>
              <q-card-section class="q-pt-none">
                <q-timeline color="primary" dense>
                  <q-timeline-entry
                    v-for="(activity, index) in recentActivities"
                    :key="index"
                    :title="activity.title"
                    :subtitle="activity.date"
                    :icon="activity.icon"
                    :color="activity.color"
                  >
                    <div class="text-caption">
                      {{ activity.description }}
                    </div>
                  </q-timeline-entry>
                </q-timeline>
              </q-card-section>
            </q-card>

            Status Distribution Chart
            <q-card flat bordered class="q-mb-lg">
              <q-card-section>
                <div class="text-h6 text-weight-medium">Status Distribution</div>
              </q-card-section>
              <q-card-section class="q-pt-none">
                <div class="chart-container">
                  <canvas ref="statusChart"></canvas>
                </div>
              </q-card-section>
            </q-card>
          </div>

          <!-- Right Column -->
          <div class="col-md-4">
            <!-- Quick Actions -->
            <q-card flat bordered class="q-mb-lg">
              <q-card-section>
                <div class="text-h6 text-weight-medium">Quick Actions</div>
              </q-card-section>
              <q-card-section class="q-pt-none">
                <div class="column q-gutter-y-sm">
                  <q-btn
                    color="primary"
                    icon="add"
                    label="New Request"
                    unelevated
                    v-if="userRole === 'Business Personnel'"
                    @click="$router.push('/changeDetails')"
                  />
                  <q-btn
                    color="secondary"
                    icon="refresh"
                    label="Refresh Data"
                    unelevated
                    @click="refreshData"
                  />
                  <q-btn
                    color="accent"
                    icon="download"
                    label="Export Report"
                    unelevated
                  />
                  <q-btn
                    color="grey-7"
                    icon="help"
                    label="Get Help"
                    unelevated
                  />
                </div>
              </q-card-section>
            </q-card>

            <!-- Priority Requests -->
            <q-card flat bordered class="q-mb-lg">
              <q-card-section>
                <div class="text-h6 text-weight-medium">Priority Requests</div>
              </q-card-section>
              <q-card-section class="q-pt-none">
                <q-list bordered separator>
                  <q-item
                    v-for="(request, index) in priorityRequests"
                    :key="index"
                    clickable
                    @click="viewProgress(null, request)"
                  >
                    <q-item-section>
                      <q-item-label>{{ request.title }}</q-item-label>
                      <q-item-label caption>
                        <q-badge :color="priorityColors[request.priority]" class="q-mr-sm">
                          {{ request.priority }}
                        </q-badge>
                        Due: {{ request.dueDate }}
                      </q-item-label>
                    </q-item-section>
                    <q-item-section side>
                      <q-icon name="chevron_right" color="grey"/>
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-card-section>
            </q-card>
          </div>
        </div>

        <!-- Recent Requests Table (Only for Business Personnel) -->
        <template v-if="userRole === 'Business Personnel'">
          <q-card flat bordered class="q-mb-xl">
            <q-card-section class="q-pa-md">
              <div class="text-h6 text-weight-medium">Your Recent Requests</div>
            </q-card-section>

            <q-table
              :rows="filteredRequests"
              :columns="columns"
              row-key="id"
              flat
              dense
              bordered
              separator="cell"
              @row-click="viewProgress"
              :pagination.sync="pagination"
              :loading="loading"
              :rows-per-page-options="[5, 10, 20]"
              class="sticky-header-table"
            >
              <template v-slot:body-cell-status="props">
                <q-td :props="props">
                  <q-badge
                    :color="statusColors[props.row.status]"
                    class="status-badge q-px-sm q-py-xs"
                  >
                    <q-icon
                      :name="statusIcons[props.row.status]"
                      size="xs"
                      class="q-mr-xs"
                    />
                    {{ props.row.status }}
                  </q-badge>
                </q-td>
              </template>

              <template v-slot:body-cell-progress="props">
                <q-td :props="props">
                  <div class="progress-tracker">
                    <div
                      v-for="(step, index) in props.row.progress"
                      :key="index"
                      class="progress-step"
                      :class="{'completed': step.done, 'current': isCurrentStep(step, props.row)}"
                      :title="step.role + (step.done ? ' (Completed)' : ' (Pending)')"
                    ></div>
                  </div>
                </q-td>
              </template>
            </q-table>
          </q-card>
        </template>
      </div>

      <!-- Progress Tracker Dialog -->
      <q-dialog v-model="showProgress">
        <q-card class="compact-progress-dialog">
          <q-card-section class="bg-primary text-white">
            <div class="row items-center no-wrap">
              <div class="text-h6">Progress: {{ selectedRequest?.title }}</div>
              <q-space/>
              <q-btn icon="close" flat round dense v-close-popup/>
            </div>
          </q-card-section>

          <q-card-section class="q-pt-sm scrollable-section">
            <div class="row">
              <div class="col-12 col-md-8 q-pr-md">
                <div class="text-subtitle2 q-mb-sm">Approval Workflow</div>
                <q-timeline color="primary" layout="dense" class="compact-timeline">
                  <q-timeline-entry
                    v-for="(step, index) in trackerSteps"
                    :key="index"
                    :title="step.role"
                    :subtitle="step.date ? formatDate(step.date) : 'Pending'"
                    :icon="step.done ? 'check_circle' : 'schedule'"
                    :color="step.done ? 'green' : 'grey'"
                  >
                    <div v-if="step.description" class="text-caption text-grey-8 q-mt-xs">
                      {{ step.description }}
                    </div>
                    <q-linear-progress
                      v-if="step.done"
                      :value="1"
                      :color="step.done ? 'green' : 'grey'"
                      track-color="grey-3"
                      class="q-mt-xs"
                    />
                  </q-timeline-entry>
                </q-timeline>
              </div>

              <div class="col-12 col-md-4">
                <div class="text-subtitle2 q-mb-sm">Request Details</div>
                <q-card flat bordered class="q-pa-sm">
                  <div class="detail-item q-mb-xs">
                    <div class="detail-label">Status:</div>
                    <q-badge :color="statusColors[selectedRequest?.status]">
                      {{ selectedRequest?.status }}
                    </q-badge>
                  </div>

                  <div class="detail-item q-mb-xs">
                    <div class="detail-label">Submitted:</div>
                    <div>{{
                        selectedRequest?.progress[0]?.date ? formatDate(selectedRequest.progress[0].date) : 'N/A'
                      }}
                    </div>
                  </div>

                  <div class="detail-item q-mb-xs">
                    <div class="detail-label">By:</div>
                    <div>{{ selectedRequest?.submittedBy }}</div>
                  </div>

                  <div class="detail-item q-mb-xs">
                    <div class="detail-label">Assigned:</div>
                    <div>{{ selectedRequest?.assignedTo }}</div>
                  </div>

                  <div class="detail-item q-mb-xs">
                    <div class="detail-label">Priority:</div>
                    <div>{{ selectedRequest?.priority }}</div>
                  </div>

                  <q-separator class="q-my-xs"/>

                  <div class="detail-item">
                    <div class="detail-label">Completion:</div>
                    <div class="text-right">
                      {{ Math.round(calculateCompletion(selectedRequest?.progress) * 100) }}%
                    </div>
                  </div>
                  <q-linear-progress
                    :value="calculateCompletion(selectedRequest?.progress)"
                    color="primary"
                    track-color="grey-3"
                    class="q-mt-xs"
                  />
                </q-card>
              </div>
            </div>
          </q-card-section>

          <q-card-actions align="right" class="q-px-md q-pb-md">
            <q-btn
              flat
              label="Close"
              color="primary"
              v-close-popup
              size="sm"
            />
          </q-card-actions>
        </q-card>
      </q-dialog>
    </q-page-container>

    <!-- Footer -->
    <q-footer class="bg-grey-1 text-grey-8 q-pa-sm">
      <div class="row items-center justify-between q-px-lg">
        <div>&copy; {{ new Date().getFullYear() }} Change Request System</div>
        <div class="text-caption">Last updated: {{ lastUpdated }}</div>
      </div>
    </q-footer>
  </q-layout>
</template>


<script lang="ts" setup >
import { ref, computed, onMounted } from 'vue'
import { useUser } from 'stores/user'
import { date } from 'quasar'

const userStore = useUser()
const search = ref('')
const statusFilter = ref('All')
const loading = ref(false)
const statusChart = ref(null)

const userName = computed(() => userStore.user?.fullName || 'Guest')
const userRole = computed(() => userStore.user?.role || '')

// Current date formatted
const currentDate = computed(() => {
  return date.formatDate(new Date(), 'dddd, MMMM D, YYYY')
})

const lastUpdated = computed(() => {
  return date.formatDate(new Date(), 'MMM D, h:mm A')
})

// Sample data
const requests = ref([
  {
    id: 1,
    title: 'Update Server Configuration',
    status: 'In Review',
    submittedBy: 'Ronaldo',
    assignedTo: 'Team Leader',
    priority: 'High',
    dueDate: '2025-08-15',
    progress: [
      { role: 'Business Personnel', done: true, date: '2025-07-25', description: 'Submitted initial request' },
      { role: 'Team Leader', done: true, date: '2025-07-26', description: 'Reviewed and forwarded' },
      { role: 'Project Manager', done: false, date: '', description: '' },
      { role: 'QA Manager', done: false, date: '', description: '' },
      { role: 'IT Head', done: false, date: '', description: '' },
      { role: 'Director', done: false, date: '', description: '' },
      { role: 'Developer', done: false, date: '', description: '' },
    ]
  },
  {
    id: 2,
    title: 'Change Brand Logo and Theme',
    status: 'Approved',
    submittedBy: 'Aisha',
    assignedTo: 'Developer',
    priority: 'Medium',
    dueDate: '2025-08-10',
    progress: [
      { role: 'Business Personnel', done: true, date: '2025-07-22', description: 'Submitted design specs' },
      { role: 'Team Leader', done: true, date: '2025-07-23', description: 'Approved design concept' },
      { role: 'Project Manager', done: true, date: '2025-07-24', description: 'Allocated resources' },
      { role: 'QA Manager', done: true, date: '2025-07-24', description: 'Verified brand guidelines' },
      { role: 'IT Head', done: true, date: '2025-07-25', description: 'Approved implementation plan' },
      { role: 'Director', done: true, date: '2025-07-26', description: 'Final approval granted' },
      { role: 'Developer', done: false, date: '', description: 'Implementation in progress' },
    ]
  },
  {
    id: 3,
    title: 'Implement New Notification System',
    status: 'Draft',
    submittedBy: 'Ronaldo',
    assignedTo: 'Team Leader',
    priority: 'Low',
    dueDate: '2025-09-01',
    progress: [
      { role: 'Business Personnel', done: false, date: '', description: '' },
      { role: 'Team Leader', done: false, date: '', description: '' },
      { role: 'Project Manager', done: false, date: '', description: '' },
      { role: 'QA Manager', done: false, date: '', description: '' },
      { role: 'IT Head', done: false, date: '', description: '' },
      { role: 'Director', done: false, date: '', description: '' },
      { role: 'Developer', done: false, date: '', description: '' },
    ]
  }
])

const statusOptions = [
  { label: 'All Statuses', value: 'All' },
  { label: 'Draft', value: 'Draft' },
  { label: 'In Review', value: 'In Review' },
  { label: 'Approved', value: 'Approved' },
  { label: 'Rejected', value: 'Rejected' },
  { label: 'Implemented', value: 'Implemented' }
]

const statusColors = {
  Draft: 'grey',
  'In Review': 'orange',
  Approved: 'green',
  Rejected: 'red',
  Implemented: 'blue'
}

const statusIcons = {
  Draft: 'drafts',
  'In Review': 'hourglass_top',
  Approved: 'check_circle',
  Rejected: 'cancel',
  Implemented: 'verified'
}

const priorityColors = {
  High: 'red',
  Medium: 'orange',
  Low: 'blue'
}

// Recent activities
const recentActivities = ref([
  {
    title: 'New request submitted',
    description: 'Server configuration update by Ronaldo',
    date: '2 hours ago',
    icon: 'description',
    color: 'primary'
  },
  {
    title: 'Request approved',
    description: 'Brand logo change approved by Director',
    date: '1 day ago',
    icon: 'check_circle',
    color: 'green'
  },
  {
    title: 'Review completed',
    description: 'Team Leader reviewed notification system',
    date: '2 days ago',
    icon: 'rate_review',
    color: 'orange'
  }
])

const priorityRequests = computed(() => {
  return requests.value
    .filter(r => r.priority === 'High')
    .slice(0, 3)
})

const columns = [
  {
    name: 'id',
    label: 'ID',
    align: 'left',
    field: 'id',
    sortable: true,
    width: '80px'
  },
  {
    name: 'title',
    label: 'Title',
    align: 'left',
    field: 'title',
    sortable: true
  },
  {
    name: 'status',
    label: 'Status',
    align: 'center',
    field: 'status',
    sortable: true,
    width: '150px'
  },
  {
    name: 'progress',
    label: 'Progress',
    align: 'center',
    field: row => calculateCompletion(row.progress),
    sortable: true,
    width: '200px'
  },
  {
    name: 'submittedBy',
    label: 'Submitted By',
    align: 'left',
    field: 'submittedBy',
    sortable: true
  },
  {
    name: 'assignedTo',
    label: 'Assigned To',
    align: 'left',
    field: 'assignedTo',
    sortable: true
  },
  {
    name: 'priority',
    label: 'Priority',
    align: 'center',
    field: 'priority',
    sortable: true,
    width: '120px'
  }
]

const pagination = ref({
  page: 1,
  rowsPerPage: 10,
  sortBy: 'id',
  descending: false
})

const filteredRequests = computed(() => {
  let filtered = requests.value

  // Apply search filter
  if (search.value) {
    const searchTerm = search.value.toLowerCase()
    filtered = filtered.filter(r =>
      r.title.toLowerCase().includes(searchTerm) ||
      r.submittedBy.toLowerCase().includes(searchTerm) ||
      r.id.toString().includes(searchTerm)
    )
  }

  // Apply status filter
  if (statusFilter.value !== 'All') {
    filtered = filtered.filter(r => r.status === statusFilter.value)
  }

  // Apply role-based filtering
  // if (userStore.user.role === 'Business Personnel') {
  //   filtered = filtered.filter(r => r.submittedBy === userStore.user.name)
  // } else {
  //   filtered = filtered.filter(r => r.assignedTo === userStore.user.role)
  // }
  const filteredRequests = computed(() => {
    if (!userStore.user?.role || !userStore.user?.fullName) return []

    return allRequests.value.filter(r =>
      userStore.user.role === 'Business Personnel'
        ? r.submittedBy === userStore.user.fullName
        : r.assignedTo === userStore.user.role
    )
  })

  // Apply sorting
  const { sortBy, descending } = pagination.value
  if (sortBy) {
    filtered.sort((a, b) => {
      const aVal = a[sortBy]
      const bVal = b[sortBy]

      if (aVal < bVal) return descending ? 1 : -1
      if (aVal > bVal) return descending ? -1 : 1
      return 0
    })
  }

  return filtered
})

const totalRequests = computed(() => filteredRequests.value.length)
const inReviewRequests = computed(() => filteredRequests.value.filter(r => r.status === 'In Review').length)
const approvedRequests = computed(() => filteredRequests.value.filter(r => r.status === 'Approved').length)
const implementedRequests = computed(() => filteredRequests.value.filter(r => r.status === 'Implemented').length)

const showProgress = ref(false)
const trackerSteps = ref([])
const selectedRequest = ref(null)

function viewProgress(evt, row) {
  selectedRequest.value = row
  trackerSteps.value = row.progress || []
  showProgress.value = true
}

function calculateCompletion(progress) {
  if (!progress) return 0
  const completed = progress.filter(step => step.done).length
  return completed / progress.length
}

function isCurrentStep(step, request) {
  if (step.done) return false
  const firstPendingIndex = request.progress.findIndex(s => !s.done)
  return request.progress.indexOf(step) === firstPendingIndex
}

function formatDate(dateString) {
  return date.formatDate(dateString, 'MMM D, YYYY - h:mm A')
}

function refreshData() {
  loading.value = true
  // Simulate API call
  setTimeout(() => {
    loading.value = false
    $q.notify({
      type: 'positive',
      message: 'Data refreshed successfully',
      icon: 'refresh'
    })
  }, 1000)
}

// Initialize chart when component mounts
onMounted(() => {
  // Wait for Chart.js to be loaded from CDN
  if (typeof Chart === 'undefined') {
    console.error('Chart.js not loaded! Make sure you added the CDN to your index.html')
    return
  }

  // Create chart after next tick to ensure DOM is ready
  setTimeout(() => {
    if (statusChart.value) {
      const ctx = statusChart.value.getContext('2d')
      new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Draft', 'In Review', 'Approved', 'Rejected', 'Implemented'],
          datasets: [{
            data: [
              requests.value.filter(r => r.status === 'Draft').length,
              requests.value.filter(r => r.status === 'In Review').length,
              requests.value.filter(r => r.status === 'Approved').length,
              requests.value.filter(r => r.status === 'Rejected').length,
              requests.value.filter(r => r.status === 'Implemented').length
            ],
            backgroundColor: [
              '#9e9e9e', // grey
              '#ff9800', // orange
              '#4caf50', // green
              '#f44336', // red
              '#2196f3' // blue
            ],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom'
            }
          },
          cutout: '70%'
        }
      })
    }
  }, 100)
})
</script>

<style scoped>
.dashboard-header {
  background-color: #f8f9fa;
}

.dashboard-content {
  max-width: 1400px;
  margin: 0 auto;
}

.metric-card {
  border-radius: 12px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  height: 100%;
}

.metric-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
}

.sticky-header-table {
  height: 400px;
}

.status-badge {
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.5px;
}

.progress-tracker {
  display: flex;
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  background-color: #e0e0e0;
}

.progress-step {
  flex: 1;
  height: 100%;
  margin-right: 2px;
  background-color: #e0e0e0;
}

.progress-step:last-child {
  margin-right: 0;
}

.progress-step.completed {
  background-color: #4caf50;
}

.progress-step.current {
  background-color: #2196f3;
  animation: pulse 1.5s infinite;
}

.chart-container {
  position: relative;
  height: 300px;
  width: 100%;
}

.compact-progress-dialog {
  width: 800px;
  max-width: 90vw;
  max-height: 70vh;
  display: flex;
  flex-direction: column;
}

.scrollable-section {
  overflow-y: auto;
  flex-grow: 1;
}

.compact-timeline {
  padding: 0;
  margin: 0;
}

.compact-timeline .q-timeline__content {
  padding: 8px 0;
}

.compact-timeline .q-timeline__title {
  font-size: 0.9rem;
  margin-bottom: 2px;
}

.compact-timeline .q-timeline__subtitle {
  font-size: 0.75rem;
  margin-bottom: 4px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  font-size: 0.85rem;
}

.detail-label {
  font-weight: 500;
  color: #666;
}

.detail-value {
  color: #333;
}

@keyframes pulse {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
  100% {
    opacity: 1;
  }
}

/* Responsive adjustments */
@media (max-width: 1024px) {
  .dashboard-content {
    padding: 0 16px;
  }
}

@media (max-width: 600px) {
  .sticky-header-table {
    height: 350px;
  }

  .compact-progress-dialog {
    width: 95vw;
    max-height: 80vh;
  }
}
</style>
<script setup lang="ts">
</script>
