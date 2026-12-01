import React, { useLayoutEffect } from 'react';
import './TemporaryHostingNotice.css';

export default function TemporaryHostingNotice() {
  useLayoutEffect(() => {
    const previousTitle = document.title;
    document.title = '';
    document.body.classList.add('temporary-hosting-blank');
    return () => {
      document.body.classList.remove('temporary-hosting-blank');
      document.title = previousTitle;
    };
  }, []);

  return null;
}
