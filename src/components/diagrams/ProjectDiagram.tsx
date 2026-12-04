import type { ProjectItem } from '../../data/portfolio';

interface ProjectDiagramProps {
  type: ProjectItem['diagramType'];
  title: string;
}

export function ProjectDiagram({ type, title }: ProjectDiagramProps) {
  switch (type) {
    case 'ocean':
      return (
        <svg
          viewBox="0 0 280 148"
          width="100%"
          height="100%"
          role="img"
          aria-label={`Data pipeline schematic for ${title}`}
        >
          <rect x="6" y="6" width="268" height="136" rx="4" fill="#ffffff" stroke="#e5e2da" />
          <text x="18" y="22" fill="#73716a" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
            NETCDF → 101×241 GRID → 16×16 CNN PATCHES
          </text>
          <line x1="18" y1="29" x2="262" y2="29" stroke="#e5e2da" />

          <rect x="18" y="40" width="74" height="58" rx="3" fill="#eef3ff" stroke="#1d4ed8" />
          <text x="55" y="56" textAnchor="middle" fill="#141413" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
            7 Surface
          </text>
          <text x="55" y="68" textAnchor="middle" fill="#1d4ed8" fontSize="7" fontFamily="JetBrains Mono, monospace">
            SST · SSS · SLA
          </text>
          <text x="55" y="80" textAnchor="middle" fill="#1d4ed8" fontSize="7" fontFamily="JetBrains Mono, monospace">
            Curr &amp; Wind U/V
          </text>

          <path d="M92 69 L110 69" stroke="#4e4d48" strokeWidth="1.5" />

          <rect x="110" y="40" width="70" height="58" rx="3" fill="#f2f0ea" stroke="#4e4d48" />
          <text x="145" y="58" textAnchor="middle" fill="#141413" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
            2,214 Patches
          </text>
          <text x="145" y="71" textAnchor="middle" fill="#4e4d48" fontSize="7" fontFamily="JetBrains Mono, monospace">
            16×16×7 Input
          </text>
          <text x="145" y="84" textAnchor="middle" fill="#73716a" fontSize="6.8" fontFamily="JetBrains Mono, monospace">
            70 / 15 / 15 Split
          </text>

          <path d="M180 69 L196 69" stroke="#15803d" strokeWidth="1.5" />

          <rect x="196" y="40" width="66" height="58" rx="3" fill="#eefbf2" stroke="#15803d" />
          <text x="229" y="57" textAnchor="middle" fill="#141413" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
            14 Depths
          </text>
          <text x="229" y="70" textAnchor="middle" fill="#15803d" fontSize="7" fontFamily="JetBrains Mono, monospace">
            5m – 1,000m
          </text>
          <text x="229" y="83" textAnchor="middle" fill="#15803d" fontSize="7" fontFamily="JetBrains Mono, monospace">
            R² = 98.14%
          </text>

          <rect x="18" y="108" width="244" height="22" rx="2" fill="#faf9f6" stroke="#e5e2da" />
          <text x="140" y="122" textAnchor="middle" fill="#141413" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
            GLORYS Regridded (24,341 pts) · RMSE 0.9861 °C · MAE 0.6326 °C
          </text>
        </svg>
      );

    case 'churn':
      return (
        <svg
          viewBox="0 0 280 148"
          width="100%"
          height="100%"
          role="img"
          aria-label={`RandomForest workflow schematic for ${title}`}
        >
          <rect x="6" y="6" width="268" height="136" rx="4" fill="#ffffff" stroke="#e5e2da" />
          <text x="18" y="22" fill="#73716a" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
            TELECOM CHURN · RANDOM FOREST (100 TREES)
          </text>
          <line x1="18" y1="29" x2="262" y2="29" stroke="#e5e2da" />

          <rect x="18" y="40" width="76" height="60" rx="3" fill="#f2f0ea" stroke="#4e4d48" />
          <text x="56" y="57" textAnchor="middle" fill="#141413" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
            19 Features
          </text>
          <text x="56" y="70" textAnchor="middle" fill="#4e4d48" fontSize="6.8" fontFamily="JetBrains Mono, monospace">
            Usage · Billing
          </text>
          <text x="56" y="82" textAnchor="middle" fill="#4e4d48" fontSize="6.8" fontFamily="JetBrains Mono, monospace">
            Contract · Demo
          </text>

          <path d="M94 70 L110 70" stroke="#1d4ed8" strokeWidth="1.5" />

          <rect x="110" y="40" width="70" height="60" rx="3" fill="#eef3ff" stroke="#1d4ed8" />
          <text x="145" y="57" textAnchor="middle" fill="#141413" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
            Ensemble
          </text>
          <text x="145" y="70" textAnchor="middle" fill="#1d4ed8" fontSize="7" fontFamily="JetBrains Mono, monospace">
            100 Trees
          </text>
          <text x="145" y="83" textAnchor="middle" fill="#73716a" fontSize="6.8" fontFamily="JetBrains Mono, monospace">
            scikit-learn
          </text>

          <path d="M180 70 L196 70" stroke="#15803d" strokeWidth="1.5" />

          <rect x="196" y="40" width="66" height="60" rx="3" fill="#eefbf2" stroke="#15803d" />
          <text x="229" y="57" textAnchor="middle" fill="#141413" fontSize="7.2" fontFamily="JetBrains Mono, monospace">
            Streamlit UI
          </text>
          <text x="229" y="70" textAnchor="middle" fill="#15803d" fontSize="6.8" fontFamily="JetBrains Mono, monospace">
            Risk Score
          </text>
          <text x="229" y="83" textAnchor="middle" fill="#15803d" fontSize="6.8" fontFamily="JetBrains Mono, monospace">
            CSV Batch
          </text>

          <rect x="18" y="109" width="244" height="21" rx="2" fill="#141413" />
          <text x="140" y="123" textAnchor="middle" fill="#faf9f6" fontSize="7.2" fontFamily="JetBrains Mono, monospace">
            Feature Importance Diagnostics + Retention Actions
          </text>
        </svg>
      );
  }
}
