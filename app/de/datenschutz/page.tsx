import { permanentRedirect } from 'next/navigation';

// One public privacy notice; preserve legacy footer and external links.
export default function DatenschutzPage() {
  permanentRedirect('/legal/privacy');
}
