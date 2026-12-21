import { defineStore } from 'pinia';

export const useFiltersStore = defineStore('filters', {
  state: () => ({
    // какой попап открыт: 'author' | 'year' | 'genre' | null
    activeFilter: null,
    // применённый фильтр: { type, value } или null
    filterValue: null,
    // сортировка по году: 'default' | 'desc' (сначала новые) | 'asc' (сначала старые)
    sortOrder: 'default',
  }),
  actions: {
    toggleFilter(name) {
      this.activeFilter = this.activeFilter === name ? null : name;
    },
    applyFilter(type, value) {
      // повторный клик по тому же значению снимает фильтр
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
