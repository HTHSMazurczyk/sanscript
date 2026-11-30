/**
 * Play the audio associated with each lesson
 * @param {string} audio_name name of the audio file
 */
function playAudio(audio_name) {
  const path = `assets/audio/${audio_name}.mp3`
  new Audio(path).play()
}

/**
 * Reveal Answer button for Bhartuh
 */
function showBhartuh() {
  document.getElementById('bhartuhAnswer').style.display = 'block'
  document.getElementById('please').style.display = 'block'
}

/**
 * Reveal Answer button for Varsa
 */
function showVarsa() {
  document.getElementById('varsaAnswer').style.display = 'block'
}

/**
 * Reveal Answer button for Gurusukra
 *
 */
function showGurusukra() {
  document.getElementById('gurusukAnswer').style.display = 'block'
}

/**
 * Disable the apostrophe button
 */
window.onload = () => {
  let apostrophe = document.querySelector("button[onclick*='apostrophe']")
  apostrophe.classList.add('disabled')
  apostrophe.parentElement.title = 'Breath mark makes no sound'
}
