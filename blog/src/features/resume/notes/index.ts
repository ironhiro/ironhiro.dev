import type { ComponentType } from 'react';
import { DotNet5MigrationNote } from './DotNet5MigrationNote';
import { MultiviewNote } from './MultiviewNote';
import { PaymentNote } from './PaymentNote';
import { YhLibraryNote } from './YhLibraryNote';

/** Note bodies by slug; titles and summaries live in `notes` in data.tsx. */
export const noteBodies: Record<string, ComponentType> = {
  payment: PaymentNote,
  'dotnet5-migration': DotNet5MigrationNote,
  multiview: MultiviewNote,
  yhlibrary: YhLibraryNote,
};
