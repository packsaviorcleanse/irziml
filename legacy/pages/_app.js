// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import '../styles/global.scss';
import Preloader from '../components/Preloader';

export default function VergeApp({ Component, pageProps }) {
  return (
    <>
      <Preloader />
      <Component {...pageProps} />
    </>
  );
}
