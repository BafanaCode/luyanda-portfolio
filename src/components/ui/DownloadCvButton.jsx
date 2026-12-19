import { Download } from 'lucide-react';
import { profile } from '../../data/profile.js';
import { useAssetAvailable } from '../../hooks/useAssetAvailable.js';
import Button from './Button.jsx';

export default function DownloadCvButton({ variant = 'ghost' }) {
  const available = useAssetAvailable(profile.cv.href, 'pdf');

  return (
    <Button
      variant={variant}
      icon={Download}
      href={profile.cv.href}
      download={profile.cv.filename}
      disabled={!available}
      title={available ? undefined : 'CV file not found: add public/files/Luyanda_Nhlapho_CV.pdf'}
    >
      Download CV
    </Button>
  );
}
