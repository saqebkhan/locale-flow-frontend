import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import { THEMES } from '../constants';

export const useThemeStore = defineStore('theme', () => {
  const theme = ref<typeof THEMES[keyof typeof THEMES]>(
    (localStorage.getItem('app-theme') as any) || THEMES.SYSTEM
  );

  const applyTheme = () => {
    const applyThemeLogic = () => {
      const root = window.document.documentElement;
      let isDark = theme.value === THEMES.DARK;
      
      if (theme.value === THEMES.SYSTEM) {
        isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      }
      
      if (isDark) {
        root.classList.add(THEMES.DARK);
      } else {
        root.classList.remove(THEMES.DARK);
      }
      
      localStorage.setItem('app-theme', theme.value);
    };

    // Use View Transitions API if supported for ultra-smooth cross-fade
    if (!(document as any).startViewTransition) {
      applyThemeLogic();
      return;
    }

    (document as any).startViewTransition(() => {
      applyThemeLogic();
    });
  };

  watch(theme, () => {
    applyTheme();
  });

  return {
    theme,
    applyTheme
  };
});
