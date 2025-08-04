<template>
  <div class="q-pa-md approval-container">
    <!-- Header Section -->
    <div class="header-section text-center q-mb-lg">
      <div class="text-h4 text-weight-bold text-primary q-mb-xs">Change Request Approval</div>
      <div class="text-subtitle1 text-grey-7">Review and approve the change request workflow</div>
      <q-separator class="q-my-md" color="primary" inset/>
    </div>

    <!-- Summary Card with Tabs -->
    <q-card class="summary-card q-mb-lg shadow-3">
      <q-tabs
        v-model="summaryTab"
        dense
        class="text-grey-7 bg-grey-2"
        active-color="primary"
        indicator-color="primary"
        align="justify"
      >
        <q-tab name="details" label="Change Details"/>
        <q-tab name="risk" label="Risk Assessment"/>
        <q-tab name="impact" label="Change Impact"/>
      </q-tabs>

      <q-separator/>

      <q-tab-panels v-model="summaryTab" animated>
        <!-- Change Details Panel -->
        <q-tab-panel name="details" class="q-pa-md">
          <div class="row q-col-gutter-md">
            <div class="col-12">
              <div class="text-h6 text-weight-medium text-indigo-8 q-mb-sm">Change Details</div>
            </div>
            <div class="col-md-4 col-sm-6 col-12">
              <div class="metric-card">
                <div class="metric-label">Source Of Change</div>
                <div class="metric-value">{{ changeDetailsSummary.sourceOfChange || 'Not assessed' }}</div>
              </div>
            </div>
              <div class="col-md-4 col-sm-6 col-12">
                <div class="metric-card">
                  <div class="metric-label">Requested by</div>
                  <div class="metric-value">{{ changeDetailsSummary.requestedBy || 'Not assessed' }}</div>
                </div>
              </div>
              <div class="col-md-4 col-sm-6 col-12">
                <div class="metric-card">
                  <div class="metric-label">Type of Change</div>
                  <div class="metric-value">{{ changeDetailsSummary.typeOfChange || 'Not assessed' }}</div>
                </div>
              </div>
              <div class="col-md-4 col-sm-6 col-12">
                <div class="metric-card">
                  <div class="metric-label">Date Requested</div>
                  <div class="metric-value">{{ new Date().toLocaleString() }}</div>
                </div>
              </div>

              <div class="col-md-4 col-sm-6 col-12">
                <div class="metric-card">
                  <div class="metric-label">Cost Implication</div>
                  <div class="metric-value">{{ changeDetailsSummary.costImplication || 'Not assessed' }}</div>
                </div>
              </div>

              <div class="col-md-4 col-sm-6 col-12">
                <div class="metric-card">
                  <div class="metric-label">Client Name</div>
                  <div class="metric-value">{{ changeDetailsSummary.clientName || 'Not assessed' }}</div>
                </div>
              </div>
              <div class="col-12">
                <div class="detail-item">
                  <span class="detail-label"> Change Description:</span>
                  <div class="detail-value description-text  text-primary q-mt-xs">
                    {{ changeDetailsSummary.changeDescription || 'No description provided' }}
                  </div>
                </div>
              </div>
            </div>

        </q-tab-panel>

        <!-- Risk Assessment Panel -->
        <q-tab-panel name="risk" class="q-pa-md">
          <div class="row q-col-gutter-md">
            <div class="col-12">
              <div class="text-h6 text-weight-medium text-indigo-8 q-mb-sm">Risk Assessment</div>
            </div>
            <div class="col-md-4 col-sm-6 col-12">
              <div class="metric-card">
                <div class="metric-label">Risk Type</div>
                <div class="metric-value">{{ riskDataSummary.riskType || 'Not assessed' }}</div>
              </div>
            </div>
            <div class="col-md-4 col-sm-6 col-12">
              <div class="metric-card">
                <div class="metric-label"> Risk Likelihood</div>
                <div class="metric-value">{{ riskDataSummary.riskLikelihood || 'Not assessed' }}</div>
              </div>
            </div>
            <div class="col-md-4 col-sm-6 col-12">
              <div class="metric-card">
                <div class="metric-label">Risk Impact</div>
                <div class="metric-value">{{ riskDataSummary.riskImpact || 'not assessed' }}</div>
              </div>
            </div>

          </div>
        </q-tab-panel>

        <!-- Change Impact Panel -->
        <q-tab-panel name="impact" class="q-pa-md">
          <div class="row q-col-gutter-md">
            <div class="col-12">
              <div class="text-h6 text-weight-medium text-indigo-8 q-mb-sm">Change Impact Evaluation</div>
            </div>
            <div class="col-md-4 col-sm-6 col-12">
              <div class="metric-card">
                <div class="metric-label">Change Type</div>
                <div class="metric-value">{{ changeImpactSummary.changeType || 'Not specified' }}</div>
              </div>
            </div>
            <div class="col-md-4 col-sm-6 col-12">
              <div class="metric-card">
                <div class="metric-label">Change Impact</div>
                <div class="metric-value">{{ changeImpactSummary.changeImpact || 'Not specified' }}</div>
              </div>
            </div>
            <div class="col-md-4 col-sm-6 col-12">
              <div class="metric-card">
                <div class="metric-label">Change priority</div>
                <div class="metric-value">{{ changeImpactSummary.changePriority || 'Not specified' }}</div>
              </div>
            </div>
            <div class="col-md-4 col-sm-6 col-12">
              <div class="metric-card">
                <div class="metric-label">Environment Impacted</div>
                <div class="metric-value">{{ changeImpactSummary.environmentImpacted || 'Not specified' }}</div>
              </div>
            </div>
            <div class="col-md-4 col-sm-6 col-12">
              <div class="metric-card">
                <div class="metric-label"> Test Summary</div>
                <div class="metric-value">{{ changeImpactSummary.summaryChangeTest || 'Not specified' }}</div>
              </div>
            </div>
            <div class="col-12 q-mt-md">
              <q-linear-progress
                :value="0.7"
                color="warning"
                track-color="grey-3"
                class="q-mt-sm"
              />
              <div class="text-caption text-grey-7 q-mt-xs">Implementation Progress: 70%</div>
            </div>
          </div>
        </q-tab-panel>
      </q-tab-panels>
    </q-card>

    <!-- Approval Workflow Section -->
    <div class="approval-workflow-section">
      <div class="text-h5 text-weight-medium text-center q-mb-md">Approval Workflow</div>

      <!-- Approval Timeline -->
      <div class="approval-timeline q-mb-xl">
        <div class="timeline-header q-mb-md">
          <div class="text-subtitle1 text-grey-8">Current Status: {{ currentApprovalStatus || 'Pending' }}</div>
          <q-linear-progress
            :value="approvalProgress"
            color="primary"
            track-color="grey-3"
            class="q-mt-sm"
          />
          <div class="text-caption text-grey-7 q-mt-xs">
            {{ completedApprovalsCount }} of {{ visibleApprovers.length }} steps completed
          </div>
        </div>

        <div class="timeline-items">
          <div
            v-for="(approver, index) in visibleApprovers"
            :key="index"
            class="timeline-item"
            :class="{
              'current-step': isCurrentStep(approver),
              'completed-step': approver.signedAt,
              'pending-step': !approver.signedAt && !isCurrentStep(approver)
            }"
          >
            <div class="timeline-marker">
              <q-icon
                :name="approver.signedAt ? 'check_circle' : isCurrentStep(approver) ? 'radio_button_checked' : 'radio_button_unchecked'"
                :color="approver.signedAt ? 'positive' : isCurrentStep(approver) ? 'primary' : 'grey-5'"
                size="sm"
              />
            </div>
            <div class="timeline-content">
              <div class="timeline-role text-weight-medium">{{ approver.role }}</div>

              <!-- Readonly View -->
              <div v-if="!canEdit(approver)" class="timeline-details">
                <div class="timeline-status">
                  <q-chip
                    dense
                    :color="approver.status === 'Approved' ? 'positive' : approver.status === 'Rejected' ? 'negative' : 'grey'"
                    text-color="white"
                    class="q-mr-sm"
                  >
                    {{ approver.status || 'Pending' }}
                  </q-chip>
                </div>
                <div v-if="approver.comment" class="timeline-comment q-mt-xs">
                  <q-icon name="comment" size="xs" class="q-mr-xs"/>
                  <span class="text-caption">{{ approver.comment }}</span>
                </div>
                <div v-if="approver.signedBy" class="timeline-signature text-caption text-grey-7 q-mt-xs">
                  <q-icon name="person" size="xs" class="q-mr-xs"/>
                  {{ approver.signedBy }} on {{ approver.signedAt }}
                </div>
              </div>

              <!-- Editable View -->
              <div v-else class="editable-approval q-mt-sm">
                <div class="text-subtitle2 q-mb-xs">Your Approval Required</div>
                <q-select
                  v-model="approver.status"
                  :options="['Approved', 'Rejected']"
                  label="Decision *"
                  outlined
                  dense
                  class="q-mb-sm"
                  :rules="[val => !!val || 'Decision is required']"
                />
                <q-input
                  v-model="approver.comment"
                  type="textarea"
                  label="Comments *"
                  outlined
                  dense
                  class="q-mb-sm"
                  :rules="[val => !!val || 'Comments are required']"
                />
                <div class="action-buttons">
                  <q-btn
                    color="primary"
                    label="Approve"
                    unelevated
                    class="q-mr-sm"
                    :disabled="!approver.status || !approver.comment || approver.status !== 'Approved'"
                    @click="signOff(index)"
                  />
                  <q-btn
                    color="negative"
                    label="Reject"
                    outline
                    :disabled="!approver.status || !approver.comment || approver.status !== 'Rejected'"
                    @click="signOff(index)"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="action-section text-center q-mt-xl">
      <q-btn
        label="Save Draft"
        color="grey"
        outline
        class="q-mr-sm"
        @click="saveDraft"
      />
      <q-btn
        label="Submit Final Approval"
        color="primary"
        unelevated
        :disable="!isFullyApproved"
        @click="submitFinalApproval"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import {ref, computed, watch, onMounted} from 'vue'
import {useUser} from 'stores/user'
import {useQuasar} from 'quasar'
import {useChangeRequestStore} from 'stores/changeRequest'

const $q = useQuasar()
const userStore = useUser()
const changeStore = useChangeRequestStore()

const userRole = computed(() => userStore.user.role)
const userName = computed(() => userStore.user.fullName || userStore.user.name || 'Unknown User')

onMounted(() => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      approvers.value = JSON.parse(stored)
    } else {
      approvers.value = defaultApprovers()
    }
  } catch {
    approvers.value = defaultApprovers()
  }

  const savedDetails = sessionStorage.getItem('changeDetails')
  if (savedDetails) {
    changeStore.changeDetails = JSON.parse(savedDetails)
  }
  const savedRisk = sessionStorage.getItem('riskAssessment')
  if (savedRisk) {
    changeStore.riskAssessment = JSON.parse(savedRisk)
  }
  const savedImpact = sessionStorage.getItem('changeImpactEvaluation')
  if (savedImpact) {
    changeStore.changeImpactEvaluation = JSON.parse(savedImpact)
  }

})

const changeDetailsSummary = computed(() => changeStore.changeDetails)
const riskDataSummary = computed(() => changeStore.riskAssessment)
const changeImpactSummary = computed(() => changeStore.changeImpactEvaluation)


// Define approval hierarchy order
const hierarchy = [
  'Business Personnel',
  'Change Control Committee',
  'lead Software Engineer',
  'project Manager',
  'lead infrastructure Database',
  'head consult support department',
  'Director',

]

// Key to save/load data from localStorage
const STORAGE_KEY = 'change_request_approvals'

// Define the type for each approver object
interface Approver {
  role: string
  status: string
  comment: string
  signedBy: string
  signedAt: string
}

// Load approvers from localStorage or initialize defaults
const approvers = ref<Approver[]>([])
const summaryTab = ref('details')

function defaultApprovers(): Approver[] {
  return [
    {role: 'Business Personnel', status: '', comment: '', signedBy: '', signedAt: ''},
    {role: 'Team Leader', status: '', comment: '', signedBy: '', signedAt: ''},
    {role: 'Project Manager', status: '', comment: '', signedBy: '', signedAt: ''},
    {role: 'QA Manager', status: '', comment: '', signedBy: '', signedAt: ''},
    {role: 'IT Head', status: '', comment: '', signedBy: '', signedAt: ''},
    {role: 'Director', status: '', comment: '', signedBy: '', signedAt: ''},
    {role: 'Developer', status: '', comment: '', signedBy: '', signedAt: ''},
  ]
}


// Watch approvers and save to localStorage on changes
watch(
  approvers,
  (newVal) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newVal))
  },
  {deep: true}
)

// Filter approvers that the user can see (own role + roles below in hierarchy)
const visibleApprovers = computed(() => {
  const currentIndex = hierarchy.indexOf(userRole.value)
  if (currentIndex === -1) return [] // Unknown role, show nothing

  return approvers.value.filter(a => {
    const idx = hierarchy.indexOf(a.role)
    // Show approvers with index <= current user's index
    return idx <= currentIndex
  })
})

// Check if current approver can edit (only if role matches and not signed yet)
function canEdit(approver: Approver) {
  return approver.role === userRole.value && !approver.signedAt
}

// Check if this is the current step in the workflow
function isCurrentStep(approver: Approver) {
  if (approver.signedAt) return false
  const currentIndex = hierarchy.indexOf(userRole.value)
  const approverIndex = hierarchy.indexOf(approver.role)
  return currentIndex === approverIndex
}

// Calculate approval progress
const approvalProgress = computed(() => {
  const completed = visibleApprovers.value.filter(a => a.signedAt).length
  return completed / visibleApprovers.value.length
})

// Count completed approvals
const completedApprovalsCount = computed(() => {
  return visibleApprovers.value.filter(a => a.signedAt).length
})

// Current approval status text
const currentApprovalStatus = computed(() => {
  const completed = completedApprovalsCount.value
  const total = visibleApprovers.value.length

  if (completed === 0) return 'Not Started'
  if (completed === total) return 'Completed'
  return `In Progress (${completed}/${total})`
})

// Check if all approvals are complete
const isFullyApproved = computed(() => {
  return visibleApprovers.value.every(a => a.status === 'Approved' && a.signedAt)
})

// Risk score calculation
const riskScore = computed(() => {
  const impactScores = {Low: 1, Medium: 2, High: 3}
  const likelihoodScores = {Low: 1, Medium: 2, High: 3}

  const impact = riskAssessment.value.impact
  const likelihood = riskAssessment.value.likelihood

  if (!impact || !likelihood) return 'N/A'

  const score = impactScores * likelihoodScores
  return `${score}/9`
})

// Risk score color class
const riskScoreClass = computed(() => {
  const score = riskScore.value
  if (score === 'N/A') return ''
  const num = parseInt(score)
  if (num <= 3) return 'low-risk'
  if (num <= 6) return 'medium-risk'
  return 'high-risk'
})

// Impact color class
const impactClass = computed(() => {
  const impact = riskAssessment.value.impact
  if (!impact) return ''
  return impact.toLowerCase() + '-risk'
})

// Likelihood color class
const likelihoodClass = computed(() => {
  const likelihood = riskAssessment.value.likelihood
  if (!likelihood) return ''
  return likelihood.toLowerCase() + '-risk'
})

// Sign off handler
async function signOff(index: number) {
  const approver = approvers.value[index]
  if (!approver) {
    $q.notify({type: 'negative', message: 'Approver not found'})
    return
  }
  if (!approver.status || !approver.comment) {
    $q.notify({type: 'warning', message: 'Please select a decision and provide a comment.'})
    return
  }

  approver.signedBy = userName.value
  approver.signedAt = new Date().toLocaleString()

  $q.notify({
    type: 'positive',
    message: approver.status === 'Approved'
      ? 'Approval submitted successfully'
      : 'Rejection submitted successfully',
    icon: approver.status === 'Approved' ? 'thumb_up' : 'thumb_down'
  })

  // ======= YOUR BACKEND CONNECTION CODE (COMMENTED) =======
  /*
  // Example backend submission - do not delete
  try {
    await api.submitApproval({
      role: approver.role,
      status: approver.status,
      comment: approver.comment,
      signedBy: approver.signedBy,
      signedAt: approver.signedAt,
    })
  } catch (error) {
    console.error('Backend submission failed:', error)
  }
  */
  // =========================================================
}

function saveDraft() {
  $q.notify({
    type: 'info',
    message: 'Draft saved successfully',
    icon: 'save'
  })
}

function submitFinalApproval() {
  $q.dialog({
    title: 'Confirm Final Submission',
    message: 'Are you sure you want to submit this for final approval? This action cannot be undone.',
    cancel: true,
    persistent: true
  }).onOk(() => {
    $q.notify({
      type: 'positive',
      message: 'Change request submitted for final approval',
      icon: 'check_circle'
    })

    // ======= YOUR FINAL SUBMISSION CODE (COMMENTED) =======
    /*
    // Example final submission - do not delete
    try {
      await api.finalSubmit({
        changeDetails: changeDetails.value,
        approvals: approvers.value
      })
    } catch (error) {
      console.error('Final submission failed:', error)
    }
    */
    // ======================================================
  })
}
</script>

<style scoped>
.approval-container {
  max-width: 1200px;
  margin: 0 auto;
}

.header-section {
  padding-bottom: 16px;
}

.summary-card {
  border-radius: 8px;
  overflow: hidden;
}

.detail-item {
  margin-bottom: 12px;
}

.detail-label {
  font-weight: 500;
  color: #555;
  margin-right: 8px;
}

.detail-value {
  color: #333;
}

.description-text {
  background: #f8f9fa;
  padding: 12px;
  border-radius: 4px;
  border-left: 3px solid #1976d2;
}

.metric-card {
  background: white;
  border-radius: 6px;
  padding: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  height: 100%;
}

.metric-label {
  font-size: 0.85rem;
  color: #666;
  margin-bottom: 4px;
}

.metric-value {
  font-size: 1.1rem;
  font-weight: 500;
}

.low-risk {
  color: #4caf50;
}

.medium-risk {
  color: #ff9800;
}

.high-risk {
  color: #f44336;
}

.approval-workflow-section {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.05);
}

.timeline-items {
  position: relative;
  padding-left: 24px;
}

.timeline-items::before {
  content: '';
  position: absolute;
  left: 7px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #e0e0e0;
}

.timeline-item {
  position: relative;
  padding-bottom: 24px;
  padding-left: 24px;
}

.timeline-marker {
  position: absolute;
  left: 0;
  top: 0;
  background: white;
  z-index: 1;
}

.timeline-content {
  background: #f8f9fa;
  padding: 16px;
  border-radius: 6px;
  position: relative;
}

.timeline-content::before {
  content: '';
  position: absolute;
  left: -8px;
  top: 16px;
  width: 0;
  height: 0;
  border-top: 8px solid transparent;
  border-bottom: 8px solid transparent;
  border-right: 8px solid #f8f9fa;
}

.timeline-role {
  color: #333;
  margin-bottom: 8px;
}

.timeline-status {
  display: inline-block;
}

.timeline-comment {
  color: #555;
  background: white;
  padding: 6px 8px;
  border-radius: 4px;
  display: inline-block;
}

.timeline-signature {
  margin-top: 4px;
}

.editable-approval {
  background: white;
  padding: 16px;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.action-buttons {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}

/* Status classes for timeline items */
.completed-step .timeline-content {
  background: #e8f5e9;
  border-left: 3px solid #4caf50;
}

.current-step .timeline-content {
  background: #e3f2fd;
  border-left: 3px solid #1976d2;
}

.pending-step .timeline-content {
  background: #f5f5f5;
  border-left: 3px solid #9e9e9e;
}

.action-section {
  padding: 24px 0;
  border-top: 1px solid #e0e0e0;
  margin-top: 32px;
}

@media (max-width: 600px) {
  .timeline-items {
    padding-left: 16px;
  }

  .timeline-item {
    padding-left: 16px;
  }

  .action-buttons {
    flex-direction: column;
  }

  .action-buttons .q-btn {
    width: 100%;
    margin-bottom: 8px;
    margin-right: 0 !important;
  }
}
</style>
