'use client';

import { useState, useEffect } from 'react';
import { loadingConfig } from '@/lib/data';
import './LoadingScreen.css';

interface LoadingScreenProps {
  onLoadingComplete?: () => void;
  name?: string;
  role?: string;
}

export default function LoadingScreen({
  onLoadingComplete,
  name = "MUDDASAR",
  role = "SOFTWARE ENGINEER"
}: LoadingScreenProps) {
  const [containerStage, setContainerStage] = useState<'none' | 'name' | 'role'>('none');
  const [stage, setStage] = useState<'initial' | 'name' | 'role' | 'complete'>('initial');
  const [showParticles, setShowParticles] = useState(false);

  useEffect(() => {
    setShowParticles(true);
  }, []);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setStage('name');
      setContainerStage('name');
    }, 100);

    const timer2 = setTimeout(() => {
      setStage('role');
      setContainerStage('role');
    }, 2000);

    const timer3 = setTimeout(() => {
      setStage('complete');
      onLoadingComplete?.();
    }, 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onLoadingComplete]);

  if (stage === 'complete') return null;

  const particles = showParticles ? Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    animationDelay: Math.random() * 5,
    animationDuration: 4 + Math.random() * 4,
    size: 2 + Math.random() * 6
  })) : [];

  return (
    <div className="loading-screen">
      <div className="loading-bg">
        <div className="shining-orb orb1"></div>
        <div className="shining-orb orb2"></div>
        <div className="shining-orb orb3"></div>
        <div className="shining-orb orb4"></div>
        <div className="shining-circle circle1"></div>
        <div className="shining-circle circle2"></div>
        <div className="shining-circle circle3"></div>
        <div className="shining-circle circle4"></div>
        <div className="shining-circle circle5"></div>
        <div className="shining-circle circle6"></div>
        <div className="glow-ring ring1"></div>
        <div className="glow-ring ring2"></div>
        <div className="glow-ring ring3"></div>
      </div>

      {showParticles && (
        <div className="particle-container">
          {particles.map(particle => (
            <div
              key={particle.id}
              className="particle"
              style={{
                left: `${particle.left}%`,
                bottom: '0',
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animationDelay: `${particle.animationDelay}s`,
                animationDuration: `${particle.animationDuration}s`
              }}
            />
          ))}
        </div>
      )}

      <div className={`loading-container ${containerStage}-stage`}>
        <div className="loading-content">
          {stage === 'name' && (
            <h1 className="loading-name">
              {name.split('').map((char, index) => (
                <span
                  key={index}
                  className="loading-name-letter"
                  style={{
                    animationDelay: `${index * 0.06}s`,
                    display: 'inline-block',
                  }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </h1>
          )}

          {stage === 'role' && (
            <div className="loading-role-wrapper">
              <p className="loading-role">{role}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}