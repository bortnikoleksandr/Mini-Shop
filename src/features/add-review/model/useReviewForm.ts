import { reactive } from 'vue'
import { useLocalReviewStore } from '@/entities/product'
import { minLength, required, useFormValidation, useToast } from '@/shared/lib'

export function useReviewForm(getProductId: () => number, onAdded: () => void) {
  const store = useLocalReviewStore()
  const toast = useToast()

  const values = reactive({
    author: '',
    rating: '5',
    comment: ''
  })

  const form = useFormValidation(values, {
    author: [required('Вкажіть імʼя'), minLength(2, 'Імʼя має містити щонайменше 2 символи')],
    rating: [required('Оберіть оцінку')],
    comment: [required('Напишіть відгук'), minLength(10, 'Відгук має містити щонайменше 10 символів')]
  })

  function submit() {
    if (!form.validateAll()) {
      return
    }
    const productId = getProductId()
    store.add(productId, {
      id: `local-${Date.now()}`,
      author: values.author.trim(),
      rating: Number(values.rating),
      comment: values.comment.trim(),
      date: new Date().toISOString()
    })
    values.author = ''
    values.rating = '5'
    values.comment = ''
    form.reset()
    toast.success('Відгук додано')
    onAdded()
  }

  return { values, form, submit }
}
