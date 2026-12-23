import { ref, watch } from 'vue';

export type Theme = 'light' | 'dark';

const getInitialTheme = (): Theme => {
  if (typeof window !== 'undefined' && window.localStorage) {
    return (localStorage.getItem('theme') as Theme | null) || 'dark';
  }
  return 'dark';
};

const theme = ref<Theme>(getInitialTheme());

function setTheme(newTheme: Theme): void {
  theme.value = newTheme;
  if (typeof window !== 'undefined' && window.localStorage) {
    localStorage.setItem('theme', newTheme);
  }
}

function toggleTheme(): void {
  setTheme(theme.value === 'light' ? 'dark' : 'light');
}

export function useTheme() {
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    watch(
      theme,
      (newTheme) => {
        const body = document.body;
        body.classList.remove('bg-primary-dark', 'bg-secondary-light');
        if (newTheme === 'dark') {
          body.classList.add('bg-primary-dark');
        } else {
          body.classList.add('bg-secondary-light');
        }
      },
      { immediate: true }
    );
  }
  return { theme, setTheme, toggleTheme };
}
