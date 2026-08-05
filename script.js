const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const copyLinkBtn = document.getElementById('copyLinkBtn');
const shareBtn = document.getElementById('shareBtn');
const responseBox = document.getElementById('responseBox');
const shareLink = document.getElementById('shareLink');
const params = new URLSearchParams(window.location.search);
const herName = params.get('name') || 'Franny';
const herNameLabel = document.getElementById('herName');
const herNameInline = document.getElementById('herNameInline');

herNameLabel.textContent = herName;
herNameInline.textContent = herName;

const fallbackBaseUrl = 'http://192.168.0.235:8000/';
const pageBaseUrl = window.location.protocol === 'file:'
  ? fallbackBaseUrl
  : `${window.location.origin}${window.location.pathname}`;

const shareableUrl = new URL(pageBaseUrl);
shareableUrl.searchParams.set('name', herName);
shareLink.textContent = shareableUrl.toString();

const setNoButtonPosition = () => {
  const rect = noBtn.getBoundingClientRect();
  const dialogShift = rect.width < 160 ? 14 : 20;
  noBtn.style.transform = `translate(${dialogShift}px, 0px)`;
};

const copyLink = async () => {
  try {
    await navigator.clipboard.writeText(shareableUrl.toString());
    copyLinkBtn.textContent = 'Copied!';
  } catch {
    copyLinkBtn.textContent = 'Copy unavailable';
  }
};

const shareLinkNow = async () => {
  const shareText = `Will you be my girlfriend, ${herName}?`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Will you be my girlfriend?',
        text: shareText,
        url: shareableUrl.toString(),
      });
      shareBtn.textContent = 'Shared';
    } catch {
      shareBtn.textContent = 'Share cancelled';
    }
    return;
  }

  await copyLink();
  shareBtn.textContent = 'Link copied';
};

yesBtn.addEventListener('click', () => {
  responseBox.classList.remove('hidden');
});

copyLinkBtn.addEventListener('click', copyLink);
shareBtn.addEventListener('click', shareLinkNow);

noBtn.addEventListener('click', () => {
  setNoButtonPosition();
  const current = parseFloat(noBtn.style.transform?.replace(/[^0-9.-]/g, '') || '0');
  let moveX = 0;
  let moveY = 0;

  if (Number.isFinite(current)) {
    moveX = current * -1 + 20;
    moveY = current > 0 ? -10 : 10;
  } else {
    moveX = 20;
    moveY = 0;
  }

  noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
  noBtn.style.transition = 'transform 0.15s ease';
});
