import React from 'react';
import { render, screen } from '@testing-library/react';

jest.mock('framer-motion', () => {
  const ReactActual = require('react');

  const stripMotionProps = (props: Record<string, unknown>) => {
    const {
      children: _c,
      initial: _i,
      animate: _a,
      exit: _e,
      transition: _t,
      variants: _v,
      whileHover: _wh,
      whileTap: _wt,
      whileInView: _wiv,
      viewport: _vp,
      layout: _l,
      layoutId: _lid,
      ...rest
    } = props;
    return rest;
  };

  const motionHandler = {
    get(_: unknown, tag: string) {
      return function MotionComponent(props: Record<string, unknown>) {
        const { children, style, ...p } = props;
        const clean = stripMotionProps(p) as Record<string, unknown>;
        const mergedStyle =
          style && typeof style === 'object' && !Array.isArray(style)
            ? Object.fromEntries(
                Object.entries(style as Record<string, unknown>).filter(
                  ([key]) => !['y', 'scale', 'opacity', 'x'].includes(key) || typeof (style as any)[key] !== 'object',
                ),
              )
            : style;
        return ReactActual.createElement(tag, { ...clean, style: mergedStyle }, children);
      };
    },
  };

  return {
    motion: new Proxy({}, motionHandler),
    AnimatePresence: ({ children }: { children?: React.ReactNode }) =>
      ReactActual.createElement(ReactActual.Fragment, null, children),
    useScroll: () => ({
      scrollYProgress: {
        get: () => 0,
        on: () => () => {},
        onChange: () => () => {},
      },
    }),
    useTransform: () => 0,
  };
});

import App from './App';

test('affiche la marque SecondSouffle', () => {
  render(<App />);
  expect(screen.getAllByText(/SecondSouffle/i).length).toBeGreaterThan(0);
});
