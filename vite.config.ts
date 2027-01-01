import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('recharts') || id.includes('d3-')) {
              return 'vendor-charts';
            }
            if (id.includes('react-router')) {
              return 'vendor-router';
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons';
            }
            if (id.includes('react-dom') || id.includes('/react/')) {
              return 'vendor-react';
            }
          }
          if (id.includes('src/content/lessons/l0-')) return 'lessons-l0';
          if (id.includes('src/content/lessons/l1-')) return 'lessons-l1';
          if (id.includes('src/content/lessons/l2-')) return 'lessons-l2';
          if (id.includes('src/content/lessons/l3-')) return 'lessons-l3';
          if (id.includes('src/content/lessons/l4-')) return 'lessons-l4';
          if (id.includes('src/content/lessons/l5-')) return 'lessons-l5';
          if (id.includes('src/data/assessment/')) return 'assessment-bank';
          if (id.includes('src/data/simulation/refrigeratorProcess')) {
            return 'sim-refrigerator-data';
          }
          if (id.includes('src/data/workSimulation/')) {
            return 'work-sim-data';
          }
          if (id.includes('src/data/advancedLab/')) {
            return 'advanced-lab-data';
          }
          if (id.includes('src/data/flashcards')) return 'flashcards-data';
          if (id.includes('src/data/pocketGuide')) return 'pocket-guide-data';
          if (id.includes('src/data/improvementScenarios')) return 'improvement-sim-data';
          if (id.includes('src/components/visuals/Module01Visuals')) return 'visuals-mod01';
          if (id.includes('src/components/visuals/Module02Visuals')) return 'visuals-mod02';
          if (id.includes('src/components/visuals/Module03Visuals')) return 'visuals-mod03';
          if (id.includes('src/components/visuals/Module04Visuals')) return 'visuals-mod04';
          if (id.includes('src/components/visuals/ImprovementScenarioVisuals')) {
            return 'visuals-improvement';
          }
        },
      },
    },
  },
});
