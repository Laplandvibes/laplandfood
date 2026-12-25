import type { ReactNode } from 'react';

/** Lakisivujen yhteinen kehys: teksti tulee verkoston yhteisestä osasta (shared/Legal), kehys on sivuston oma valkoinen paneeli. */
export default function Lakisivu({ children }: { children: ReactNode }) {
  return (
    <section className="fd-ehdot">
      <div className="ev-sisus">
        <div className="fd-ehdot-kortti fd-laki">{children}</div>
      </div>
    </section>
  );
}
