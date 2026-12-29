import { createApp } from 'vue';
import OdsRadiogroup from './radiogroup.vue';

const examples = [
  { id: 'ods-radio-vue-1', selectedValue: '40' },
  { id: 'ods-radio-vue-2', selectedValue: '' },
];

document.addEventListener('DOMContentLoaded', () => {
  examples.forEach(({ id, selectedValue }, index) => {
    const element = document.getElementById(id);

    if (!element) {
      return;
    }

    const app = createApp({
      name: `OdsRadiogroupApp${index + 1}`,
      components: { OdsRadiogroup },
      data: () => ({
        selectedValue,
        items: {
          20: 'Item 20',
          40: 'Item 40',
          60: 'Item 60',
        },
        fieldsetText: 'Select an option: ',
      }),
    });
    app.mount(element);
  });
});
