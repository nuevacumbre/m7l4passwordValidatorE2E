import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import PasswordValidator from '../components/PasswordValidator.vue'

describe('PasswordValidator.vue', () => {
  it('debe mostrar error si la contraseña tiene menos de 8 caracteres', () => {
    const wrapper = mount(PasswordValidator)
    const input = wrapper.find('input')
    
    input.setValue('1234567')
    
    const errorMsg = wrapper.find('.error')
    expect(errorMsg.exists()).toBe(true)
    expect(errorMsg.text()).toContain('❌ Mínimo 8 caracteres') // ¡Ajustado!
  })

  it('debe mostrar éxito si la contraseña es válida (8+ chars y número)', async () => {
    const wrapper = mount(PasswordValidator)
    const input = wrapper.find('input')
    
    await input.setValue('password123')
    
    // Forzar actualización
    await wrapper.vm.$nextTick()
    
    const successMsg = wrapper.find('.success')
    expect(successMsg.exists()).toBe(true)
    expect(successMsg.text()).toContain('✅ Contraseña válida')
  })

  it('debe actualizar el mensaje en tiempo real mientras el usuario escribe', async () => {
    const wrapper = mount(PasswordValidator)
    const input = wrapper.find('input')
    
    await input.setValue('corto')
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.error').exists()).toBe(true)
    
    await input.setValue('ahoraesvalida123')
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.success').exists()).toBe(true)
  })
})