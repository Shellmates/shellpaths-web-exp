"use client";

import { useEffect } from 'react';

export default function HiddenProbe() {
  const hiddenEndpoint = '/api/internal/flags';

  useEffect(() => {
    if (window.location.hash !== '#audit') {
      return;
    }

    fetch(hiddenEndpoint)
      .then((response) => response.json())
      .then(() => {})
      .catch(() => {});
  }, [hiddenEndpoint]);

  return null;
}
