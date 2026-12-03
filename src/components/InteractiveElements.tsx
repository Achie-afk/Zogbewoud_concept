import type React from 'react';
import { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { getRevealMotionConfig } from '../utils/zogebouwd';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  className = '',
  y = 12,
}) => {
  const prefersReduced = useReducedMotion();
  const motionConfig = getRevealMotionConfig(Boolean(prefersReduced), delay, y);

  if (!motionConfig.enabled) {
    return <div className={`min-w-0 ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      initial={motionConfig.initial}
      whileInView={motionConfig.whileInView}
      viewport={motionConfig.viewport}
      transition={motionConfig.transition}
      className={`min-w-0 ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface MagneticProps {
  children: React.ReactNode;
  id?: string;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLElement>) => void;
  className?: string;
  style?: React.CSSProperties;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  ariaExpanded?: boolean;
  ariaControls?: string;
  ariaPressed?: boolean;
  ariaCurrent?: 'page' | 'step' | 'location' | 'date' | 'time' | boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  wrapperClassName?: string;
}

export const MagneticButton: React.FC<MagneticProps> = ({
  children,
  id,
  href,
  onClick,
  onKeyDown,
  className = '',
  style,
  target,
  rel,
  ariaLabel,
  ariaExpanded,
  ariaControls,
  ariaPressed,
  ariaCurrent,
  disabled,
  type = 'button',
  wrapperClassName = 'inline-block',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 340, damping: 26, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 340, damping: 26, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || disabled || !ref.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.12;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.12;
    x.set(Math.max(-5, Math.min(5, offsetX)));
    y.set(Math.max(-4, Math.min(4, offsetY)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      className={wrapperClassName}
    >
      {href ? (
        <a
          id={id}
          href={href}
          onClick={onClick}
          onKeyDown={onKeyDown}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          aria-current={ariaCurrent}
          className={className}
          style={style}
        >
          {children}
        </a>
      ) : (
        <button
          id={id}
          type={type}
          disabled={disabled}
          onClick={onClick}
          onKeyDown={onKeyDown}
          aria-label={ariaLabel}
          aria-expanded={ariaExpanded}
          aria-controls={ariaControls}
          aria-pressed={ariaPressed}
          aria-current={ariaCurrent}
          className={className}
          style={style}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
};

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  tilt?: boolean;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  style,
  tilt = true,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const [rotation, setRotation] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x: px, y: py, active: true });

    if (tilt) {
      const ry = ((px - 50) / 50) * 1.5;
      const rx = -((py - 50) / 50) * 1.5;
      setRotation({ rx, ry });
    }
  };

  const handleMouseLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
    setRotation({ rx: 0, ry: 0 });
  };

  const transformStyle =
    !prefersReduced && tilt && spotlight.active
      ? `perspective(900px) rotateX(${rotation.rx}deg) rotateY(${rotation.ry}deg) translate3d(0, -3px, 0)`
      : 'perspective(900px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative min-w-0 overflow-hidden transition-transform duration-200 ease-out ${className}`}
      style={{
        ...style,
        transform: prefersReduced ? undefined : transformStyle,
      }}
    >
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, var(--spotlight-color), transparent 72%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full min-w-0">{children}</div>
    </div>
  );
};
