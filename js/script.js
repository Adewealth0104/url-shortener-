const form = document.getElementById('shorten-form');
const urlInput = document.getElementById('url-input');
const errorMsg = document.getElementById('error-msg');
const linksContainer = document.getElementById('links-container');

let savedLinks = JSON.parse(localStorage.getItem('shortLinks')) || [];

displayLinks();

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const url = urlInput.value.trim();

  
  if (!url) {
    showError('Please add a link');
    return;
  }

  if (!isValidUrl(url)) {
    showError('Enter a valid URL (must include https://)');
    return;
  }

  hideError();

  try {
    
    const response = await fetch(
      `https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`
    );

    const shortUrl = await response.text();

    if (!shortUrl) {
      showError('Failed to shorten link. Try again.');
      return;
    }

    
    const newLink = {
      original: url,
      short: shortUrl
    };

    savedLinks.unshift(newLink);
    localStorage.setItem('shortLinks', JSON.stringify(savedLinks));

    displayLinks();
    urlInput.value = '';

  } catch (err) {
    console.error(err);
    showError('Network error. Try again later.');
  }
});


function displayLinks() {
  linksContainer.innerHTML = '';

  savedLinks.forEach((link) => {
    const linkCard = document.createElement('div');
    linkCard.className =
      'link-card d-lg-flex justify-content-between align-items-center';

    linkCard.innerHTML = `
      <div class="original-link mb-3 mb-lg-0 text-break">
        ${link.original}
      </div>

      <div class="d-lg-flex align-items-center gap-3">
        <a href="${link.short}" target="_blank" class="short-link text-decoration-none">
          ${link.short}
        </a>

        <button class="copy-btn">Copy</button>
      </div>
    `;

    const copyBtn = linkCard.querySelector('.copy-btn');

    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(link.short);

      copyBtn.textContent = 'Copied!';
      copyBtn.classList.add('copied');

      setTimeout(() => {
        copyBtn.textContent = 'Copy';
        copyBtn.classList.remove('copied');
      }, 2000);
    });

    linksContainer.appendChild(linkCard);
  });
}


function showError(msg) {
  errorMsg.textContent = msg;
  errorMsg.classList.remove('d-none');
  urlInput.classList.add('url-input-error');
}

function hideError() {
  errorMsg.classList.add('d-none');
  urlInput.classList.remove('url-input-error');
}


function isValidUrl(str) {
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}