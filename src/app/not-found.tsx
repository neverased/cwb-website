import "./(frontend)/globals.css";

import { displayFont, typefaces } from "./(frontend)/fonts";
import NotFound from "./(frontend)/not-found";

export { metadata } from "./(frontend)/not-found";

// Unmatched paths have no frontend layout in this multi-root app.
export default function MissingPage() {
  return (
    <div lang="en" className={`${typefaces} ${displayFont}`}>
      <NotFound />
    </div>
  );
}
