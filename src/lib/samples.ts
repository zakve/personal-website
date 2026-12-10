// Entries marked `sample: true` in the data files are layout placeholders, not real content.
// They are shown in `pnpm dev` so the sections can be designed and filled in,
// and they are always left out of a production build.
export const showSamples = import.meta.env.DEV;

export function withoutSamples<T extends { sample?: boolean }>(items: T[]): T[] {
  return showSamples ? items : items.filter((item) => !item.sample);
}
