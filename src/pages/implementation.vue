<script setup lang="ts">
import {reactive ,ref} from 'vue'
import {useRouter} from 'vue-router'
import {useChangeImplementation} from 'stores/implementation'  // adjust this to your correct store name
import {ChangeImplementation} from 'components/models'

const submitted=ref(false)
const editEnabled=ref(true)
const router = useRouter()
const changeImplementation = useChangeImplementation()

const form = reactive<ChangeImplementation>({
  changeImplementationId:0,
  changeRequestId:0,
  changeImplemented: '',
  dateTimeImplementation: Date.now(),
  comments: '',
  implementedBy: ''
})


const handleSubmit = async () => {
  await changeImplementation.enterChangeImplementation(form)

  if (changeImplementation.response.code === 0) {
    console.log('Submitted successfully:', changeImplementation.changeImplementation)
    // navigate if needed
    // router.push('/nextPage')
    submitted.value=true
    editEnabled.value=false
  } else {
    alert(changeImplementation.error || 'Submission failed')
  }
}

// Clear form
const clearForm = () => {
  form.changeImplemented = ''
  form.dateTimeImplementation = Date.now()
  form.comments = ''
  form.implementedBy = ''
}


const enableEdit=()=>{
  editEnabled.value=true
  submitted.value=false

}
</script>


<<template>
  <div class="text-h5 text-primary q-ma-md text-center">Change Implementation</div>
  <div class="flex flex-center">
    <q-card class="q-ma-lg" style="width: 700px; max-width: 100%;">
      <q-card-section>
        <q-select
          v-model="form.changeImplemented"
          :options="['Yes', 'No']"
          label="Change Implemented"
          :disable="!editEnabled"
        />

        <q-input
          v-model="form.dateTimeImplementation"
          label="Date and Time"
          type="datetime-local"
          :disable="!editEnabled"

        />


        <q-input
          v-model="form.comments"
          label="Comment / Reason"
          type="textarea"
          :disable="!editEnabled"
        />

        <q-input
          v-model="form.implementedBy"
          label="Implemented By"
          type="text"
          :disable="!editEnabled"
        />


        <q-card-actions align="right" class="q-mt-md">
          <q-btn
            v-if="!submitted"
            class="q-ma-sm"
            color="primary"
            label="Submit"
            @click="handleSubmit"
          />
          <q-btn
            label="Edit"
            color="secondary"
            flat
            class="q-ml-sm"
            @click="enableEdit"
          />
        </q-card-actions>
      </q-card-section>
    </q-card>
  </div>
</template>
