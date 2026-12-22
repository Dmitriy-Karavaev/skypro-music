import { defineStore } from 'pinia';

export const useFiltersStore = defineStore('filters', {
  state: () => ({
    activeFilter: null,
    filterValue: null,
    sortOrder: 'default',
  }),
  actions: {
    toggleFilter(name) {
      this.activeFilter = this.activeFilter === name ? null : name;
    },
    applyFilter(type, value) {
      const same = this.filterValue?.type === type && this.filterValue?.value === value;
      this.filterValue = same ? null : { type, value };
      this.activeFilter = null;
    },
    setSortOrder(order) {
      this.sortOrder = order;
      this.activeFilter = null;
    },
    reset() {
      this.filterValue = null;
      this.sortOrder = 'default';
    },
  },
});
