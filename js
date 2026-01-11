// Function to append the Google Reviews iframe (ElfSight widget) on the home page
function appendGoogleReviewsIframe() {
  // Check if the current page is the home page by checking if the <body> element has the class 'index'
  var isHomePage = document.body.classList.contains('index');

  if (isHomePage) {
    // Create a new iframe element
    var iframe = document.createElement('iframe');
    
    // Set the src attribute to the provided ElfSight widget URL
    iframe.src = 'https://3ada4976d062417999b48c2b54573f0c.elf.site/';
    iframe.style.width = '100%';  // Set your desired width
    iframe.style.height = '600px'; // Set your desired height
    iframe.frameBorder = '0';  // Remove borders for a clean look

    // Find the <salla-products-list> element on the page
    var sallaProductsList = document.querySelector('salla-products-list');
    
    // Check if the <salla-products-list> element exists
    if (sallaProductsList) {
      // Append the iframe after the <salla-products-list> element
      sallaProductsList.parentNode.insertBefore(iframe, sallaProductsList.nextSibling);
    } else {
      // If <salla-products-list> element doesn't exist, append the iframe to the end of the document body
      document.body.appendChild(iframe);
    }
  }
}

// Call the function to append the iframe
appendGoogleReviewsIframe();

;(function () {
  const IMG1 =
    "https://cdn.files.salla.network/homepage/99839975/4ec8df25-9945-4918-b686-e17c4c396783.webp"
  const IMG2 =
    "https://cdn.files.salla.network/homepage/99839975/840eac91-847b-4f0b-aa62-38f2fa82b6c9.webp"

  const SECTION_ID = "custom-two-images"

  function buildSectionHTML(img1, img2) {
    return `
      <section id="${SECTION_ID}" class="mt-6">
        <div class="grid grid-cols-2 gap-4">
          <img src="${img1}" alt="" loading="lazy" class="w-full h-auto rounded-md" />
          <img src="${img2}" alt="" loading="lazy" class="w-full h-auto rounded-md" />
        </div>
      </section>
    `
  }

  function inject() {
    if (document.getElementById(SECTION_ID)) return

    const brandLink = document.querySelector('a[href="https://horsemattress.co/"]')
    const container = brandLink?.closest("div.lg\\:col-span-2")
    if (!container) return

    // Add at the END of the container div
    container.insertAdjacentHTML("beforeend", buildSectionHTML(IMG1, IMG2))
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inject)
  } else {
    inject()
  }

  const obs = new MutationObserver(inject)
  obs.observe(document.documentElement, { childList: true, subtree: true })
  setTimeout(() => obs.disconnect(), 10000)
})()
