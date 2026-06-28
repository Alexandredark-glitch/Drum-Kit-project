
const volumeSlider = document.getElementById("volume");

const volumeFunction = (e) => {
const volumeValue = e.target.value;
const audios = document.querySelectorAll("audio")

audios.forEach(audio => {
audio.volume = volumeValue;
})
}
volumeSlider.addEventListener("input", volumeFunction);


const keysFunction = (e) => {

const eventKeyCode = event.keyCode

const audio = document.querySelector(`audio[data-key="${eventKeyCode}"]`)
const key = document.querySelector(`button[data-key="${eventKeyCode}"]`);
 
if(!audio) {
    return
}
audio.currentTime = 0;
audio.play()

key.classList.add("playing")
setTimeout(() => {
key.classList.remove("playing")    
}, 70);

}

window.addEventListener('keydown', keysFunction);

const buttons = document.querySelectorAll("button");


buttons.forEach(button => {
    button.addEventListener("click", (e) => {
const eventCode = e.currentTarget?.dataset.key;
const audio = document.querySelector(`audio[data-key="${eventCode}"]`)

if(!audio) {
    return
}

audio.currentTime = 0;
audio.play()
button.classList.add("playing")
setTimeout(() => {
button.classList.remove("playing")    
}, 70);



    })
})
