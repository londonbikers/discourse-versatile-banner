import { apiInitializer } from "discourse/lib/api";

// LB customisation: the banner's login buttons (#banner-btn-fb, -google,
// -local) send people to the londonbikers.com identity provider.
function navigateToCustomLoginUrl(provider) {
  const idpBaseUrl = "https://accounts.londonbikers.com/account";
  const spReturnUrl = `https://londonbikers.com/session/sso?return_path=${window.location.pathname}`;

  const idpUrl =
    provider === "Local"
      ? `${idpBaseUrl}/register?returnurl=${spReturnUrl}`
      : `${idpBaseUrl}/externalloginremote?provider=${provider}&returnurl=${spReturnUrl}`;

  window.location.assign(idpUrl);
}

const PROVIDERS = {
  "banner-btn-fb": "Facebook",
  "banner-btn-google": "Google",
  "banner-btn-local": "Local",
};

function handleClick(e) {
  const btn = e.target.closest?.(
    "#banner-btn-fb, #banner-btn-google, #banner-btn-local"
  );
  if (!btn) {
    return;
  }

  e.preventDefault();
  navigateToCustomLoginUrl(PROVIDERS[btn.id]);
}

export default apiInitializer(() => {
  document.addEventListener("click", handleClick);
});
