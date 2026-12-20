// @vitest-environment happy-dom
import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import Notification from "./Notification.vue";

describe("Notification", () => {
  it("показывает сообщение при show: true", () => {
    const wrapper = mount(Notification, {
      props: { show: true, message: "Ошибка входа" },
    });
    expect(wrapper.text()).toContain("Ошибка входа");
  });

  it("не рендерится при show: false", () => {
    const wrapper = mount(Notification, {
      props: { show: false, message: "Ошибка входа" },
    });
    expect(wrapper.find(".notification").exists()).toBe(false);
  });
});
