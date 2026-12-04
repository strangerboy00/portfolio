/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — RAJKUMAR BAGARIYA
 * ============================================================================
 * Populated from your B.Tech AI & Data Science resume.
 * Optional TODOs:
 *   - Add your exact `linkedin` / `leetcode` profile URLs under `profile.socials`.
 *   - Replace the project `repoUrl` / `liveUrl` fields with the exact repo &
 *     live demo links from your resume.
 */

export type ProjectCategory = 'Deep Learning & Data' | 'ML Web Apps';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  category: ProjectCategory;
  role: string;
  summary: string;
  impactMetric: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  diagramType: 'ocean' | 'churn';
  caseStudy: {
    problem: string;
    architecture: string;
    decisions: string[];
    outcome: string;
  };
}

export interface TrainingItem {
  id: string;
  title: string;
  organization: string;
  category: 'Certification' | 'Problem Solving';
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillGroup {
  category: string;
  note: string;
  items: { name: string; level: 'Core' | 'Applied' | 'Tooling' }[];
}

export interface PortfolioData {
  profile: {
    monogram: string;
    name: string;
    firstName: string;
    degreeLine: string;
    availability: string;
    headlinePrefix: string;
    headlineEmphasis: string;
    headlineSuffix: string;
    subheadline: string;
    location: string;
    campusLocation: string;
    university: string;
    graduationYear: string;
    cgpa: string;
    email: string;
    website: string;
    socials: {
      github: string;
      githubHandle: string;
      linkedin?: string;
      x?: string;
      leetcode?: string;
    };
  };
  about: {
    paragraphs: string[];
    metrics: { label: string; value: string; hint: string }[];
    focusAreas: string[];
  };
  projects: ProjectItem[];
  training: TrainingItem[];
  skills: SkillGroup[];
  education: {
    degree: string;
    institution: string;
    location: string;
    period: string;
    grade: string;
    highlights: string[];
  }[];
  certifications: {
    title: string;
    issuer: string;
    tag: string;
  }[];
  problemSolving: {
    platform: string;
    summary: string;
    tag: string;
  }[];
}

export const portfolioData: PortfolioData = {
  profile: {
    monogram: 'RB',
    name: 'Rajkumar Bagariya',
    firstName: 'Rajkumar',
    degreeLine: 'B.Tech in Artificial Intelligence & Data Science · Class of 2029',
    availability: 'Open to AI/ML & Data Science Projects, Internships & Collaborations',
    headlinePrefix: 'Building ',
    headlineEmphasis: 'data-driven AI',
    headlineSuffix: ' & practical ML workflows.',
    subheadline:
      'B.Tech Artificial Intelligence & Data Science student at JECRC Foundation (CGPA 8.3/10) working with Python, TensorFlow, scikit-learn, and geospatial NetCDF pipelines.',
    location: 'Sikar, Rajasthan',
    campusLocation: 'Jaipur, Rajasthan',
    university: 'JECRC Foundation, Jaipur',
    graduationYear: 'August 2029',
    cgpa: '8.3 / 10',
    email: 'bagariyarajkumar@gmail.com',
    website: 'rajkumarbagariya.me',
    socials: {
      github: 'https://github.com/strangerboy00',
      githubHandle: 'github.com/strangerboy00',
      linkedin: 'https://www.linkedin.com/in/rajkumar-bagariya-1b2259367/',
      x: 'https://x.com/Rajkumar9672j',
      // leetcode: 'https://leetcode.com/u/your-handle',
    },
  },

  about: {
    paragraphs: [
      'I am a B.Tech student specializing in Artificial Intelligence & Data Science at JECRC Foundation, Jaipur, with hands-on experience building Python-based data preprocessing workflows and machine-learning prediction systems.',
      'My interests span applied machine learning, deep learning, AI-based prediction systems, and Python analysis of real-world datasets—connecting strong algorithmic problem-solving fundamentals (200+ LeetCode problems solved and regular Codeforces practice) with practical data-driven applications.',
    ],
    metrics: [
      { label: 'B.Tech CGPA', value: '8.3 / 10', hint: 'AI & Data Science · JECRC' },
      { label: 'LeetCode Solved', value: '200', hint: 'DSA & algorithmic thinking' },
      { label: 'CNN Samples Built', value: '2,214', hint: '16 × 16 ocean patch dataset' },
      { label: 'Ocean Model R²', value: '98.14%', hint: 'RMSE 0.9861 °C · MAE 0.6326 °C' },
    ],
    focusAreas: [
      'Applied Machine Learning',
      'Deep Learning & CNNs',
      'AI-Based Prediction Systems',
      'Data Preprocessing & EDA',
      'Geospatial Data Alignment',
      'Algorithmic Problem Solving',
    ],
  },

  projects: [
    {
      id: 'ocean-subsurface-temp',
      index: '01',
      title: 'AI-Based Subsurface Temperature Prediction (Ocean)',
      subtitle: 'Multi-depth ocean temperature prediction pipeline from NetCDF & GLORYS data',
      year: 'ML Pipeline',
      category: 'Deep Learning & Data',
      role: 'ML & Data Engineering',
      summary:
        'Built an end-to-end data preparation and model evaluation workflow integrating seven observable surface-ocean predictors (SST, SSS, SLA, current U/V, wind U/V) with GLORYS temperature fields across 14 subsurface depth levels (5 m to 1,000 m).',
      impactMetric: 'RMSE 0.9861 °C · MAE 0.6326 °C · R² = 0.9814 (98.14%)',
      stack: ['Python', 'NumPy', 'xarray', 'TensorFlow', 'NetCDF', 'Docker'],
      repoUrl: 'https://github.com/strangerboy00',
      diagramType: 'ocean',
      caseStudy: {
        problem:
          'Estimating subsurface ocean temperature profiles from 5 m down to 1,000 m depth using only observable surface-ocean conditions requires precise spatial alignment across disparate NetCDF coordinate grids and strict leakage-free dataset splits.',
        architecture:
          'Processed NetCDF datasets with Python, NumPy, and xarray, cropping the study region and regridding GLORYS subsurface temperature targets onto a shared 101 × 241 surface-data grid (24,341 grid points). Extracted 2,214 CNN-ready 16 × 16 spatial patches with 7 surface input channels and 14 depth-level targets per sample.',
        decisions: [
          'Integrated seven physical surface predictors: sea surface temperature (SST), sea surface salinity (SSS), sea-level anomaly (SLA), zonal/meridional currents (U/V), and surface winds (U/V).',
          'Enforced common-validity checks across both surface inputs and GLORYS targets before patch generation.',
          'Partitioned the 2,214 samples into separate 70/15/15 splits—1,549 training, 332 validation, and 333 held-out test samples—and computed input/target mean & std scaling exclusively on the training split.',
        ],
        outcome:
          'Delivered clean multi-depth prediction evaluation with RMSE 0.9861 °C, MAE 0.6326 °C, and R² = 0.9814 (98.14%) while keeping the held-out test split strictly isolated.',
      },
    },
    {
      id: 'customer-churn-platform',
      index: '02',
      title: 'Customer Churn Prediction & Retention Platform',
      subtitle: 'End-to-end telecom churn classifier & retention insights app on Streamlit',
      year: 'ML Web App',
      category: 'ML Web Apps',
      role: 'End-to-End ML & Deployment',
      summary:
        'Developed and deployed an interactive machine-learning web application using Python, scikit-learn, and Streamlit with a 100-tree RandomForestClassifier trained on 19 demographic, usage, contract, and billing features.',
      impactMetric: '100-Tree RandomForest · 19 Features · Streamlit Cloud',
      stack: ['Python', 'scikit-learn', 'Streamlit', 'RandomForest'],
      repoUrl: 'https://github.com/strangerboy00',
      diagramType: 'churn',
      caseStudy: {
        problem:
          'Telecom operations teams need an accessible tool to estimate individual and cohort churn risk early and translate model predictions into concrete customer-retention actions.',
        architecture:
          'Trained a RandomForestClassifier ensemble of 100 decision trees across 19 customer demographic, service-usage, contract, and billing features, packaged into a dual-mode Streamlit web application hosted on Streamlit Community Cloud.',
        decisions: [
          'Built both an interactive single-customer risk assessment view and a CSV-based batch prediction pipeline for bulk scoring.',
          'Exposed model feature-importance diagnostics so stakeholders can inspect which behavioral and billing signals drive churn.',
          'Added automated retention recommendations mapped directly to each customer’s primary risk factors.',
        ],
        outcome:
          'Deployed on Streamlit Community Cloud to provide real-time churn probability scoring, batch CSV risk summaries, and actionable retention guidance.',
      },
    },
  ],

  training: [
    {
      id: 'cs50ai',
      title: 'CS50AI — Introduction to Artificial Intelligence with Python',
      organization: 'Harvard / CS50',
      category: 'Certification',
      summary: 'Foundations of search algorithms, probabilistic inference, machine learning, and neural networks in Python.',
      highlights: [
        'Implemented core AI concepts including graph search, knowledge representation, optimization, and learning pipelines in Python.',
      ],
      tags: ['Python', 'AI Search', 'Neural Networks'],
    },
    {
      id: 'cs50p',
      title: 'CS50P — Introduction to Programming with Python',
      organization: 'Harvard / CS50',
      category: 'Certification',
      summary: 'Structured Python programming, file I/O, regular expressions, testing, and object-oriented design.',
      highlights: [
        'Strengthened clean Python engineering habits for data manipulation, modular code, and automated unit tests.',
      ],
      tags: ['Python', 'Unit Testing', 'OOP'],
    },
    {
      id: 'cisco-ds',
      title: 'Data Science Essentials with Python',
      organization: 'Cisco Networking Academy',
      category: 'Certification',
      summary: 'Practical data wrangling, exploratory analysis, and foundational machine-learning workflows in Python.',
      highlights: [
        'Applied structured preprocessing and exploratory data handling techniques on real-world tabular datasets.',
      ],
      tags: ['Data Science', 'Python', 'EDA'],
    },
    {
      id: 'cp-dsa',
      title: 'LeetCode (200 Solved) & Codeforces Practice',
      organization: 'Competitive Programming & DSA',
      category: 'Problem Solving',
      summary: 'Consistent algorithmic problem solving focused on data structures, analytical reasoning, and time/space efficiency.',
      highlights: [
        'Solved 200 problems on LeetCode covering core data structures, algorithms, and programming fundamentals.',
        'Regularly practice Codeforces contests and problem sets to sharpen algorithm implementation and logical reasoning.',
      ],
      tags: ['C++', 'Python', 'Algorithms', 'Data Structures'],
    },
  ],

  skills: [
    {
      category: 'Programming Languages',
      note: 'Problem solving & web basics',
      items: [
        { name: 'Python', level: 'Core' },
        { name: 'C++', level: 'Core' },
        { name: 'SQL', level: 'Applied' },
        { name: 'HTML', level: 'Applied' },
        { name: 'CSS', level: 'Applied' },
      ],
    },
    {
      category: 'Libraries & ML Frameworks',
      note: 'Modeling & scientific arrays',
      items: [
        { name: 'NumPy', level: 'Core' },
        { name: 'scikit-learn', level: 'Core' },
        { name: 'TensorFlow', level: 'Applied' },
        { name: 'xarray', level: 'Applied' },
        { name: 'Streamlit', level: 'Applied' },
      ],
    },
    {
      category: 'Tools & Data Formats',
      note: 'Reproducibility & datasets',
      items: [
        { name: 'Git', level: 'Tooling' },
        { name: 'GitHub', level: 'Tooling' },
        { name: 'Docker', level: 'Tooling' },
        { name: 'NetCDF', level: 'Tooling' },
      ],
    },
    {
      category: 'Technical Focus',
      note: 'Core ML & data workflows',
      items: [
        { name: 'Data Preprocessing & EDA', level: 'Core' },
        { name: 'ML Workflows', level: 'Core' },
        { name: 'CNN Dataset Preparation', level: 'Applied' },
        { name: 'Geospatial Data Alignment', level: 'Applied' },
        { name: 'Algorithmic Problem Solving', level: 'Core' },
      ],
    },
  ],

  education: [
    {
      degree: 'Bachelor of Technology (B.Tech) — Artificial Intelligence & Data Science',
      institution: 'JECRC Foundation',
      location: 'Jaipur, Rajasthan',
      period: 'Expected Graduation: August 2029',
      grade: 'CGPA: 8.3 / 10',
      highlights: [
        'Focused on applied machine learning, deep learning, Python data analysis, and algorithmic problem solving.',
        'Built multi-variable ocean temperature prediction and telecom churn prediction projects alongside coursework.',
      ],
    },
  ],

  certifications: [
    {
      title: 'CS50AI — Introduction to Artificial Intelligence with Python',
      issuer: 'Harvard / CS50',
      tag: 'AI & ML',
    },
    {
      title: 'CS50P — Introduction to Programming with Python',
      issuer: 'Harvard / CS50',
      tag: 'Python',
    },
    {
      title: 'Data Science Essentials with Python',
      issuer: 'Cisco Networking Academy',
      tag: 'Data Science',
    },
  ],

  problemSolving: [
    {
      platform: 'LeetCode — 200 Problems Solved',
      summary: 'Practicing programming fundamentals, data structures, algorithms, and analytical thinking.',
      tag: '200 Solved',
    },
    {
      platform: 'Codeforces — Regular Practice',
      summary: 'Improving algorithm implementation, logical reasoning, and competitive-programming speed.',
      tag: 'Competitive',
    },
  ],
};
