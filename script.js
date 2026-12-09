// FUNCTION:
// Creates falling cherry blossom petals across the Japanese high school scene.
function createSakuraPetals() {
  const petalContainer = document.getElementById("petalContainer");

  // LOOP:
  // Spawns 20 petals with random positions and fall speeds.
  for (let i = 0; i < 20; i++) {
    const petal = document.createElement("div");
    petal.classList.add("petal");
    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = (4 + Math.random() * 4) + "s";
    petal.style.animationDelay = (Math.random() * 5) + "s";
    petalContainer.appendChild(petal);
  }
}

// Runs the petal generator when the page loads
createSakuraPetals();