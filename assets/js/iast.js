/**
 * Play audio associated with each letter
 * @param {string} id of the letter
 */
function playAudio(id) {
  const path = `assets/audio/${id}.mp3`
  new Audio(path).play()
}

// disable the audio for the apostrophe
window.onload = () => {
  let apostrophe = document.querySelector("button[onclick*='apostrophe']")
  apostrophe.classList.add('disabled')
  apostrophe.parentElement.title = 'Breath mark makes no sound'
}
