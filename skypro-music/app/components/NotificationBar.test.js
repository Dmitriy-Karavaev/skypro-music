import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import NotificationBar from './NotificationBar.vue';

describe('NotificationBar', () => {
  it('показывает сообщение при show: true', () => {
    const wrapper = mount(NotificationBar, {
      props: { show: true, message: 'Ошибка входа' },
    });
    expect(wrapper.text()).toContain('Ошибка входа');
  });

  it('не рендерится при show: false', () => {
    const wrapper = mount(NotificationBar, {
      props: { show: false, message: 'Ошибка входа' },
    });
    expect(wrapper.find('.notification').exists()).toBe(false);
  });
});
