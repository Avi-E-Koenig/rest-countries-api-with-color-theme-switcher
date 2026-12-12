import { useLocation, useNavigate } from 'react-router';
import ArrowLeftIcon from '../icons/ArrowLeftIcon';
import './BackButton.css';

export default function BackButton() {
  const navigate = useNavigate();
  const { key } = useLocation();

  function handleClick() {
    // "default" marks the first page of this visit: Back would leave the site, so go home instead.
    if (key === 'default') navigate('/');
    else navigate(-1);
  }

  return (
    <button className="back-button" type="button" onClick={handleClick}>
      <ArrowLeftIcon />
      Back
    </button>
  );
}
