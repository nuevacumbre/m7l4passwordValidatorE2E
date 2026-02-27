<template>
  <div class="validator">
    <h2>Validador de Contraseñas</h2>
    <input 
      v-model="password" 
      type="password" 
      placeholder="Escribe tu contraseña"
      class="password-input"
    >
    <div
      v-if="message"
      :class="messageClass"
    >
      {{ message }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const password = ref('')

const validationResult = computed(() => {
  if (password.value.length < 8) {
    return { text: '❌ Mínimo 8 caracteres', class: 'error' }
  }
  if (!/\d/.test(password.value)) {
    return { text: '❌ Debe incluir al menos un número', class: 'error' }
  }
  return { text: '✅ Contraseña válida', class: 'success' }
})

const message = computed(() => validationResult.value.text)
const messageClass = computed(() => validationResult.value.class)
</script>

<style scoped>
.validator {
  max-width: 400px;
  margin: 2rem auto;
  padding: 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
}
.password-input {
  width: 100%;
  padding: 8px;
  margin: 1rem 0;
}
.error {
  color: #dc3545;
  padding: 8px;
  background: #f8d7da;
  border-radius: 4px;
}
.success {
  color: #28a745;
  padding: 8px;
  background: #d4edda;
  border-radius: 4px;
}
</style>