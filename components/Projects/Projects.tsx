'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { projectsData, type Project, type TechItem, type Metric } from '@/lib/data';
import './projects.css';

type GridSize = '1x1' | '2x1' | '1x2' | '2x2';

interface GridItem {
  id: number;
  project: Project;
  size: GridSize;
  row: number;
  col: number;
}

function generateGridLayout(projects: Project[]): GridItem[] {
  const COLS = 6;
  const grid: (number | null)[][] = [];
  const items: GridItem[] = [];

  const sizeMap: Record<GridSize, { w: number; h: number }> = {
    '1x1': { w: 2, h: 2 },
    '2x1': { w: 2, h: 1 },
    '1x2': { w: 2, h: 2 },
    '2x2': { w: 2, h: 2 },
  };

  const sizePattern: GridSize[] = [
    '2x1', '1x1', '2x1', '1x1', '2x1', '1x1',
    '1x1', '2x1', '1x1', '2x1', '1x1', '2x1',
    '2x1', '1x1', '2x1', '1x1', '2x1', '1x1',
    '1x1', '2x1', '1x1', '2x1', '1x1', '2x1',
  ];

  const ensureRow = (r: number) => {
    if (!grid[r]) grid[r] = Array(COLS).fill(undefined);
  };

  const canPlace = (row: number, col: number, w: number, h: number) => {
    for (let r = row; r < row + h; r++) {
      ensureRow(r);
      for (let c = col; c < col + w; c++) {
        if (c >= COLS || grid[r][c] !== undefined) return false;
      }
    }
    return true;
  };

  const place = (row: number, col: number, w: number, h: number, id: number) => {
    for (let r = row; r < row + h; r++) {
      for (let c = col; c < col + w; c++) {
        grid[r][c] = id;
      }
    }
  };

  const findEmpty = () => {
    for (let r = 0; r < grid.length + 20; r++) {
      ensureRow(r);
      for (let c = 0; c < COLS; c++) {
        if (grid[r][c] === undefined) return { row: r, col: c };
      }
    }
    return null;
  };

  let patternIndex = 0;

  projects.forEach((project) => {
    const empty = findEmpty();
    if (!empty) return;

    const { row, col } = empty;

    let sizeName: GridSize = '1x1';
    if (patternIndex < sizePattern.length) {
      sizeName = sizePattern[patternIndex];
      patternIndex++;
    }

    let placed = false;
    const sizesToTry = [sizeName, '1x1'];

    for (const trySize of sizesToTry) {
      if (trySize !== '1x1' && trySize !== '2x1') continue;
      
      const tryOpt = sizeMap[trySize];
      if (canPlace(row, col, tryOpt.w, tryOpt.h)) {
        place(row, col, tryOpt.w, tryOpt.h, project.id);
        items.push({
          id: project.id,
          project,
          size: trySize,
          row,
          col,
        });
        placed = true;
        break;
      }
    }

    if (!placed) {
      const size = sizeMap['1x1'];
      place(row, col, size.w, size.h, project.id);
      items.push({
        id: project.id,
        project,
        size: '1x1',
        row,
        col,
      });
    }
  });

  return items;
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = useMemo(() => {
    const allCategories = projectsData.flatMap(project =>
      project.metrics
        .filter(metric => metric.label === 'Category')
        .map(metric => metric.value)
    );
    return ['All', ...new Set(allCategories)];
  }, []);

  const filteredProjects = useMemo(() => {
    let projects = projectsData;

    if (activeFilter !== 'All') {
      projects = projectsData.filter(project =>
        project.metrics.some(metric =>
          metric.label === 'Category' && metric.value === activeFilter
        )
      );
    }

    return [...projects].reverse();
  }, [activeFilter]);

  const gridItems = useMemo(() => generateGridLayout(filteredProjects), [filteredProjects]);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsPanelOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const handleClosePanel = () => {
    setIsPanelOpen(false);
    document.body.style.overflow = 'unset';
    setTimeout(() => setSelectedProject(null), 300);
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isPanelOpen) {
        handleClosePanel();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isPanelOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, 50);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    document.querySelectorAll('.magazine-tile').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [filteredProjects]);

  return (
    <div className="section">
      <div className="projects-filters">
        {categories.map((category) => {
          const count = category === 'All'
            ? projectsData.length
            : projectsData.filter(p =>
              p.metrics.some(m => m.label === 'Category' && m.value === category)
            ).length;

          return (
            <button
              key={category}
              className={`filter-tab ${activeFilter === category ? 'active' : ''}`}
              onClick={() => setActiveFilter(category)}
            >
              <span>{category}</span>
              <span className="filter-count">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="magazine-grid">
        {gridItems.map((item, index) => (
          <MagazineTile
            key={item.id}
            project={item.project}
            size={item.size}
            index={index}
            onClick={() => handleProjectClick(item.project)}
          />
        ))}
      </div>

      {selectedProject && (
        <QuantumPanel
          project={selectedProject}
          isOpen={isPanelOpen}
          onClose={handleClosePanel}
        />
      )}
    </div>
  );
}

function MagazineTile({
  project,
  size,
  index,
  onClick
}: {
  project: Project;
  size: GridSize;
  index: number;
  onClick: () => void;
}) {
  const tileRef = useRef<HTMLDivElement>(null);

  const category = project.metrics.find(m => m.label === 'Category')?.value || 'Project';

  return (
    <div
      ref={tileRef}
      className={`magazine-tile size-${size} animate-on-scroll animate-bottom-up`}
      style={{ transitionDelay: `${index * 0.04}s` }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`View project: ${project.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <div className="tile-inner">
        <div className="tile-image">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
          />
          <div className="tile-overlay"></div>
          <div className="tile-category">{category}</div>
        </div>

        <div className="tile-content">
          <h3 className="tile-title">{project.title}</h3>
          <p className="tile-description">{project.description}</p>
        </div>

        <div className="quick-view">
          <i className="fas fa-arrow-right"></i>
        </div>
      </div>
    </div>
  );
}

function QuantumPanel({
  project,
  isOpen,
  onClose
}: {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="quantum-popup-overlay">
      <div className="quantum-popup" ref={panelRef}>
        <button className="popup-close" onClick={onClose} aria-label="Close panel">
          <i className="fas fa-times"></i>
        </button>

        <div className="popup-content">
          <div className="popup-left">
            <div className="popup-image">
              <img src={project.image} alt={project.title} />
            </div>

            {project.metrics && project.metrics.length > 0 && (
              <div className="popup-metrics">
                <h3>
                  <i className="fas fa-chart-line"></i>
                  Key Metrics
                </h3>
                <div className="metrics-grid">
                  {project.metrics.map((metric: Metric, idx: number) => (
                    <div key={idx} className="metric-item">
                      <div>
                        <strong>{metric.value}</strong>
                        <span>{metric.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="popup-tech">
              <h3>
                <i className="fas fa-code"></i>
                Tech Stack
              </h3>
              <div className="tech-items">
                {project.techStack.map((tech: TechItem, idx: number) => (
                  <div key={idx} className="tech-item">
                    <i className={tech.icon}></i>
                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="popup-right">
            <div className="popup-header">
              <div className="popup-year">
                <i className="far fa-calendar-alt"></i>
                <span>{project.year}</span>
              </div>
            </div>

            <h2 className="popup-title">{project.title}</h2>
            <p className="popup-description">{project.description}</p>

            <div className="popup-section">
              <h4>
                <i className="fas fa-bullseye"></i>
                The Challenge
              </h4>
              <p>{project.challenge}</p>
            </div>

            <div className="popup-section">
              <h4>
                <i className="fas fa-lightbulb"></i>
                The Solution
              </h4>
              <p>{project.solution}</p>
            </div>

            <div className="popup-section">
              <h4>
                <i className="fas fa-align-left"></i>
                Full Description
              </h4>
              <p>{project.longDescription}</p>
            </div>

            <div className="popup-actions">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-btn github"
                  aria-label="View repository on GitHub"
                >
                  <i className="fab fa-github"></i>
                  <span>View Repo</span>
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-btn live"
                  aria-label="View live demo"
                >
                  <i className="fas fa-external-link-alt"></i>
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}