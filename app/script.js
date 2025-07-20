document.addEventListener("DOMContentLoaded", () => {
  const dotsGridContainer = document.querySelector("#dots-grid-container");
  const dotColors = ["color-1", "color-2", "color-3", "color-4", "color-5"];
  const dots = [];

  let mouseX = 0;
  let mouseY = 0;
  const effectRadius = 125; // Radius around the mouse where dots transform

  // Arcs configuration
  const numArcs = 5; // Number of concentric "rainbow" arcs
  const dotsPerArc = 20; // Number of dots in each arc
  const startRadius = 200; // Starting radius for the innermost arc (from bottom center)
  const radiusIncrement = 40; // How much each subsequent arc's radius increases
  const startAngleDeg = -150; // Starting angle for the arc (e.g., -150 degrees from horizontal)
  const endAngleDeg = -30; // Ending angle for the arc (e.g., -30 degrees from horizontal)

  // Calculate the central origin point for the arcs (bottom center of the container)
  // The container is 100vw/100vh, so relative to container
  const originX = window.innerWidth / 2;
  const originY = window.innerHeight; // Aligned with the bottom of the viewport

  // Generate dots along arcs
  for (let i = 0; i < numArcs; i++) {
    const currentRadius = startRadius + i * radiusIncrement;
    const arcColorClass = dotColors[i % dotColors.length]; // Assign different color to each arc

    for (let j = 0; j < dotsPerArc; j++) {
      const dot = document.createElement("div");
      dot.classList.add("dot");
      dot.classList.add(arcColorClass); // Color for the current arc

      // Calculate angle for this dot within the arc
      // Convert degrees to radians for Math.sin and Math.cos
      const angleDeg =
        startAngleDeg + (j / (dotsPerArc - 1)) * (endAngleDeg - startAngleDeg);
      const angleRad = angleDeg * (Math.PI / 180);

      // Calculate x and y position relative to the origin
      const dotX = originX + currentRadius * Math.cos(angleRad);
      const dotY = originY + currentRadius * Math.sin(angleRad);

      // Set the position of the dot
      dot.style.left = `${dotX}px`;
      dot.style.top = `${dotY}px`;

      dotsGridContainer.appendChild(dot);
      dots.push(dot);
    }
  }

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    requestAnimationFrame(updateDots);
  });

  function updateDots() {
    dots.forEach((dot) => {
      const dotRect = dot.getBoundingClientRect();
      const dotCenterX = dotRect.left + dotRect.width / 2;
      const dotCenterY = dotRect.top + dotRect.height / 2;

      const dx = mouseX - dotCenterX;
      const dy = mouseY - dotCenterY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < effectRadius) {
        dot.classList.add("active");
        const angleRad = Math.atan2(dy, dx);
        const angleDeg = angleRad * (180 / Math.PI);

        dot.style.transform = `translate(-25%, -25%) rotate(${angleDeg}deg)`;
      } else {
        dot.classList.remove("active");
        dot.style.transform = "translate(-25%, -25%) rotate(0deg)"; // Revert rotation
      }
    });
  }

  window.addEventListener("resize", () => {
    originX = window.innerWidth / 2;
    originY = window.innerHeight;
  });
});
