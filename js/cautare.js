const campCautare = document.querySelector("#cauta");

campCautare.addEventListener("input", () => {
  const text = campCautare.value.trim().toLowerCase();

  document.querySelectorAll("h3").forEach((titlu) => {
    if (titlu.textContent.toLowerCase().includes(text)) {
      console.log(titlu.textContent);
    }
  });
});
