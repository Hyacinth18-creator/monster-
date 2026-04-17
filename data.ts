@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";

@custom-variant dark (&:is(.dark *));

@theme inline {
    --font-heading: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    --font-sans: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    --color-monster-green: #90FF00;
    --color-monster-black: #050505;
    --color-monster-gray: #121212;
    --color-glass: rgba(255, 255, 255, 0.05);
    --color-glass-border: rgba(255, 255, 255, 0.1);
    
    --color-sidebar-ring: var(--sidebar-ring);
    --color-sidebar-border: var(--sidebar-border);
    --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
    --color-sidebar-accent: var(--sidebar-accent);
    --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
    --color-sidebar-primary: var(--sidebar-primary);
    --color-sidebar-foreground: var(--sidebar-foreground);
    --color-sidebar: var(--sidebar);
    --color-chart-5: var(--chart-5);
    --color-chart-4: var(--chart-4);
    --color-chart-3: var(--chart-3);
    --color-chart-2: var(--chart-2);
    --color-chart-1: var(--chart-1);
    --color-ring: var(--ring);
    --color-input: var(--input);
    --color-border: var(--border);
    --color-destructive: var(--destructive);
    --color-accent-foreground: var(--accent-foreground);
    --color-accent: var(--accent);
    --color-muted-foreground: var(--muted-foreground);
    --color-muted: var(--muted);
    --color-secondary-foreground: var(--secondary-foreground);
    --color-secondary: var(--secondary);
    --color-primary-foreground: var(--primary-foreground);
    --color-primary: var(--primary);
    --color-popover-foreground: var(--popover-foreground);
    --color-popover: var(--popover);
    --color-card-foreground: var(--card-foreground);
    --color-card: var(--card);
    --color-foreground: var(--foreground);
    --color-background: var(--background);
    --radius-sm: calc(var(--radius) * 0.6);
    --radius-md: calc(var(--radius) * 0.8);
    --radius-lg: var(--radius);
    --radius-xl: calc(var(--radius) * 1.4);
    --radius-2xl: calc(var(--radius) * 1.8);
    --radius-3xl: calc(var(--radius) * 2.2);
    --radius-4xl: calc(var(--radius) * 2.6);
}

:root {
    --background: #050505;
    --foreground: #ffffff;
    --card: rgba(255, 255, 255, 0.05);
    --card-foreground: #ffffff;
    --popover: #121212;
    --popover-foreground: #ffffff;
    --primary: #90FF00;
    --primary-foreground: #050505;
    --secondary: #121212;
    --secondary-foreground: #ffffff;
    --muted: #121212;
    --muted-foreground: #a1a1aa;
    --accent: #90FF00;
    --accent-foreground: #050505;
    --destructive: #ef4444;
    --border: rgba(255, 255, 255, 0.1);
    --input: rgba(255, 255, 255, 0.1);
    --ring: #90FF00;
    --radius: 0.75rem;
}

@layer base {
  * {
    @apply border-border outline-ring/50;
    }
  body {
    @apply bg-background text-foreground selection:bg-monster-green selection:text-black antialiased;
    }
  h1, h2, h3, h4, h5, h6 {
    @apply font-heading tracking-tight uppercase font-black;
  }
}

.frosted-glass {
  @apply bg-glass backdrop-blur-xl border border-glass-border;
}

.mesh-bg {
  background: 
    radial-gradient(circle at 80% 20%, rgba(144, 255, 0, 0.15) 0%, transparent 40%),
    radial-gradient(circle at 10% 80%, rgba(144, 255, 0, 0.1) 0%, transparent 40%);
}

.monster-glow {
  text-shadow: 0 0 15px rgba(144, 255, 0, 0.3);
}

.monster-border-glow {
  box-shadow: 0 0 20px rgba(144, 255, 0, 0.15);
}

