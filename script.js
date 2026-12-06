const soundLogo = document.getElementById("sound-logo");

if (soundLogo) {
  soundLogo.addEventListener("click", function(event) {
    event.preventDefault();

    const focusSound = new Audio("./sound.mp3");

    focusSound.play().catch(error => {
      console.error("Sound could not play:", error);
      alert("Sound konnte nicht abgespielt werden. Bitte überprüfe sound.mp3.");
    });

    document.getElementById("start").scrollIntoView();
  });
}