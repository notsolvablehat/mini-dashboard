import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setCurrentRoute } from '../../store/slices/uiSlice';
import type { AppDispatch } from '../../store';

interface Props {
  hostElement: HTMLElement | null;
  children: React.ReactNode;
}

const routeLabels: Record<string, string> = {
  '/': 'Overview',
  '/analytics': 'Analytics',
  '/notifications': 'Notifications',
  '/settings': 'Settings',
};

/**
 * Listens to React Router location changes and:
 * 1. Dispatches setCurrentRoute to Redux (for the Header title)
 * 2. Fires a `navigation-changed` CustomEvent on the host element (for the host page)
 */
export function NavigationEventEmitter({ hostElement, children }: Props) {
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const prevRoute = useRef<string | null>(null);

  useEffect(() => {
    if (prevRoute.current === location.pathname) return;
    prevRoute.current = location.pathname;

    dispatch(setCurrentRoute(routeLabels[location.pathname] ?? location.pathname));

    if (hostElement) {
      hostElement.dispatchEvent(
        new CustomEvent('navigation-changed', {
          detail: { route: location.pathname },
          bubbles: true,
          composed: true,
        })
      );
    }
  }, [location.pathname, hostElement, dispatch]);

  return <>{children}</>;
}
