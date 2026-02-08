const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const message = document.getElementById("message");

// Predefined safe positions for NO button (never overlaps YES)
const positions = [
  { left: 180, top: 15 },
  { left: 180, top: -25 },
  { left: 180, top: 55 },
  { left: 90,  top: -25 },
  { left: 90,  top: 55 }
];

let index = 0;

// Move NO button on hover
noBtn.addEventListener("mouseenter", () => {
  index = (index + 1) % positions.length;
  noBtn.style.left = positions[index].left + "px";
  noBtn.style.top = positions[index].top + "px";
});

// YES click behavior
yesBtn.addEventListener("click", () => {
  noBtn.style.display = "none";      // ❌ No button disappears
  message.textContent = "Yayyy! ❤️ Meet you on 15th!";
});
