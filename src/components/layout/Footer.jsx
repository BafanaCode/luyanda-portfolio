import { profile } from '../../data/profile.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner mono">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>{profile.location}</p>
      </div>
      <p className="footer__cross" aria-hidden="true">✞</p>
    </footer>
  );
}
