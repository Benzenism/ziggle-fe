import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

export const IS_MOBILE_INSTALL_APP_ALERT_DISMISSED =
  'IS_MOBILE_INSTALL_APP_ALERT_DISMISSED';

const InstallApp = () => {
  const { t } = useTranslation();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const userAgent = window.navigator.userAgent;
    const isAndroid = Boolean(userAgent.match(/Android/i));
    const isIos = Boolean(userAgent.match(/iPhone|iPad|iPod/i));
    if (!isAndroid && !isIos) return;
    if (localStorage.getItem(IS_MOBILE_INSTALL_APP_ALERT_DISMISSED)) return;
    setShow(true);
  }, []);

  if (!show) return null;

  const handleOpen = () => {
    setShow(false);
    const link = new URL(window.location.origin);
    link.pathname = '/app';
    link.searchParams.set('redirect', window.location.pathname);
    window.open(link);
  };

  const handleCancel = () => {
    localStorage.setItem(IS_MOBILE_INSTALL_APP_ALERT_DISMISSED, 'true');
    setShow(false);
  };

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
      }}
    >
      <div
        style={{
          background: 'white', borderRadius: '12px', padding: '24px',
          maxWidth: '320px', width: '90%', boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '8px', fontSize: '1.1rem', fontWeight: 700 }}>
          {t('installApp.title')}
        </h2>
        <p style={{ textAlign: 'center', color: '#666', fontSize: '0.9rem', marginBottom: '20px' }}>
          {t('installApp.text')}
        </p>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={handleCancel}
            style={{
              flex: 1, padding: '10px', border: '1px solid #ddd',
              borderRadius: '8px', cursor: 'pointer', background: 'white',
            }}
          >
            {t('installApp.cancel')}
          </button>
          <button
            onClick={handleOpen}
            style={{
              flex: 1, padding: '10px', background: '#3b82f6',
              color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer',
            }}
          >
            {t('installApp.open')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstallApp;
