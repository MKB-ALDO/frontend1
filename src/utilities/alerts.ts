import { useQuasar } from 'quasar';

export function useAlerts() {
  const $q = useQuasar();

  function responseMessageAlertP(resp: string) {
    $q.notify({
      color: 'positive',
      message: resp,
      icon: 'task_alt',
      timeout: 2000,
      position: 'top-right',
      actions: [{icon: 'close', color: 'white'}]
    })
  }

  function responseMessageAlertN(resp: string) {
    $q.notify({
      color: 'negative',
      message: resp,
      icon: 'task_alt',
      timeout: 2000,
      position: 'top-right',
      actions: [{icon: 'close', color: 'white'}]
    })
  }

  return {responseMessageAlertP, responseMessageAlertN};

}
