import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Inversa Origin Intelligence",
  description: "A comprehensive intelligence hub for ecosystem restoration and environmental AI.",
  base: "/ai_env/",
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Deep Research', link: '/deep_research_report' }
    ],

    sidebar: [
      {
        text: 'Overview',
        items: [
          { text: 'Introduction', link: '/' },
          { text: 'Deep Research Report', link: '/deep_research_report' }
        ]
      },
      {
        text: 'Research Pillars',
        items: [
          { text: 'Predictive Modeling', link: '/research/01_predictive_modeling_deep_dive' },
          { text: 'Data Infrastructure', link: '/research/02_data_infrastructure_standards' },
          { text: 'Transparent Bounties', link: '/research/03_transparent_bounty_blockchain' },
          { text: 'Edge AI Sensors', link: '/research/04_edge_ai_sensor_architectures' },
          { text: 'Montreal Context', link: '/research/05_regional_case_studies_montreal' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/brlambert7818/ai_env' }
    ]
  }
})
