'use client';

import { useEffect } from 'react';
import { SubjectId } from './atlas-data';

export function SubjectTheme({ subjectId }: { subjectId: SubjectId }) {
  useEffect(() => {
    document.documentElement.dataset.subject = subjectId;
  }, [subjectId]);

  return null;
}
