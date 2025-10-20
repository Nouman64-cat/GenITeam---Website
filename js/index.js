const menuBtn = document.getElementById("menu-btn");
const closeBtn = document.getElementById("close-btn");
const mobileMenu = document.getElementById("mobile-menu");
const overlay = document.getElementById("overlay");

menuBtn.addEventListener("click", () => {
  mobileMenu.style.left = "0";
  overlay.classList.remove("hidden");
  overlay.classList.add("opacity-100");
});

closeBtn.addEventListener("click", () => {
  mobileMenu.style.left = "-100%";
  overlay.classList.add("hidden");
  overlay.classList.remove("opacity-100");
});

overlay.addEventListener("click", () => {
  mobileMenu.style.left = "-100%";
  overlay.classList.add("hidden");
  overlay.classList.remove("opacity-100");
});

// modal js

document.addEventListener("DOMContentLoaded", () => {
  const images = [
    "./images-e/casestudy/smart-emergency.png",
    "./images-e/casestudy/hr-chatbot.png",
    "./images-e/casestudy/qa-testing-generation.png",
    "./images-e/casestudy/procedural-level.png",
    "./images-e/casestudy/interview-Mate.png",
    "./images-e/casestudy/event-planners.png",
    "./images-e/casestudy/scam-victims.png",
  ];

  const modal = document.getElementById("modal");
  const backdrop = document.getElementById("backdrop");
  const modalImage = document.getElementById("modalImage");
  const closeBtn = document.getElementById("closeBtn");
  const modalContent = document.getElementById("modalContent");
  const openBtns = document.querySelectorAll(".open-modal");

  if (!modal || !backdrop || !modalImage || !closeBtn || !modalContent) {
    console.error("One or more modal elements not found:", {
      modal,
      backdrop,
      modalImage,
      closeBtn,
      modalContent,
    });
    return;
  }

  openBtns.forEach((btn, i) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.dataset.index);
      console.log("button clicked index=", index);

      // Guard: ensure images[index] exists
      if (!images[index]) {
        console.error(
          "No image found at index",
          index,
          " — check images array and data-index values"
        );
        // Optional: show placeholder instead of failing
        modalImage.src = "https://picsum.photos/1200/800?random=9";
      } else {
        modalImage.src = images[index];
      }

      // Show modal and run transition
      modal.classList.remove("hidden");
      modal.classList.add("flex");

      // small timeout to allow the browser to apply the 'flex' and then transition
      setTimeout(() => {
        modal.classList.remove("opacity-0"); // fade in backdrop/modal
        modalContent.classList.remove("scale-95"); // zoom in content
      }, 10);

      document.body.style.overflow = "hidden";
    });
  });

  function closeModal() {
    console.log("closing modal");
    // start hide animation
    modal.classList.add("opacity-0");
    modalContent.classList.add("scale-95");

    // after animation duration (match duration-300 => 300ms) hide fully
    setTimeout(() => {
      modal.classList.remove("flex");
      modal.classList.add("hidden");
      document.body.style.overflow = "";
      // clear image src to free memory and avoid showing previous while loading next
      modalImage.src = "";
    }, 300);
  }

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    // if you click backdrop (outside modal content), close
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
});
// modal js

;


AOS.init();	
(function() {
  
	// Find all data-toggle="sticky-onscroll" elements
	$('[data-toggle="sticky-onscroll"]').each(function() {
		var sticky = $(this);
		var stickyWrapper = $('<div>').addClass('sticky-wrapper'); // insert hidden element to maintain actual top offset on page
		sticky.before(stickyWrapper);
		sticky.addClass('sticky');

		// Scroll & resize events
		$(window).on('scroll.sticky-onscroll resize.sticky-onscroll', function() {
			stickyToggle(sticky, stickyWrapper, $(this));
		});

		// On page load
		stickyToggle(sticky, stickyWrapper, $(window));
	});
  
});

