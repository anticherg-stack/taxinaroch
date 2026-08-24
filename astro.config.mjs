import { defineConfig } from 'astro/config';

export default defineConfig({
  // Обязательно оставляем домен
  site: 'https://narochtaxi.by',
  
  output: 'static',
  
  integrations: [], // Оставляем пустым или удаляем эту строчку
  
  build: {
    // Наша скоростная настройка инлайнинга CSS
    inlineStylesheets: 'always'
  }
});