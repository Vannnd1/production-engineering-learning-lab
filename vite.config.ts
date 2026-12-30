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
          if (id.includes('src/data/module01/part1')) return 'mod01-part1';
          if (id.includes('src/data/module01/part2')) return 'mod01-part2';
          if (id.includes('src/data/module01/part3')) return 'mod01-part3';
          if (id.includes('src/data/module01/part4')) return 'mod01-part4';
          if (id.includes('src/data/module02/part1')) return 'mod02-part1';
          if (id.includes('src/data/module02/part2')) return 'mod02-part2';
          if (id.includes('src/data/module02/part3')) return 'mod02-part3';
          if (id.includes('src/data/module02/part4')) return 'mod02-part4';
          if (id.includes('src/data/module03/part1')) return 'mod03-part1';
          if (id.includes('src/data/module03/part2')) return 'mod03-part2';
          if (id.includes('src/data/module03/part3')) return 'mod03-part3';
          if (id.includes('src/data/module03/part4')) return 'mod03-part4';
          if (id.includes('src/data/module04/part1')) return 'mod04-part1';
          if (id.includes('src/data/module04/part2')) return 'mod04-part2';
          if (id.includes('src/data/module04/part3')) return 'mod04-part3';
          if (id.includes('src/data/module04/part4')) return 'mod04-part4';
          if (id.includes('src/data/quizBank')) return 'quiz-bank';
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
