import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import App from './App.vue'

describe('App', () => {
  it('renders the heading', () => {
    const wrapper = mount(App)
    expect(wrapper.get('h1').text()).toBe('Vite + Vue')
  })

  it('increments the counter on click', async () => {
    const wrapper = mount(App)
    const button = wrapper.get('button')
    expect(button.text()).toContain('count is 0')
    await button.trigger('click')
    expect(button.text()).toContain('count is 1')
  })
})
