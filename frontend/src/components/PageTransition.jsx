import React from 'react';

/**
 * Wraps a page so it fades/slides in whenever the route changes.
 * The `key` (pathname) is provided by the parent, so remounting
 * on navigation replays the CSS animation.
 */
export default function PageTransition({ children, routeKey }) {
  return (
    <div className="page-enter" key={routeKey}>
      {children}
    </div>
  );
}
