const audioContext = new AudioContext();
const masterGain = audioContext.createGain();
const vco1 = audioContext.createOscillator();
const vco2 = audioContext.createOscillator();
const lfo1 = audioContext.createOscillator();
const lfo2 = audioContext.createOscillator();

const oscTypes =['sine', 'sawtooth', 'triangle', 'square']; 

vco1.type = oscTypes[0];
vco2.type = oscTypes[0];
lfo1.type = oscTypes[0];
lfo2.type = oscTypes[0];

masterGain.gain.value = 0.1;
masterGain.connect(audioContext.destination);
vco1.frequency.setValueAtTime(261.63, audioContext.currentTime);
vco2.frequency.setValueAtTime(329.63, audioContext.currentTime); 
vco1.connect(masterGain);
vco2.connect(masterGain);
lfo1.connect(masterGain);
lfo2.connect(masterGain);

// window.addEventListener('click',() => {
//     vco1.start()
// },
// {once: true}
// // );
// const led1 = document.querySelector('#led1');
// const led2 = document.querySelector('#led2');
// const led3 = document.querySelector('#led3');
// const led4 = document.querySelector('#led4');

// if(vco1.type == oscTypes[0]){
        
//         vco1.type = oscTypes[1];
//         led1.style.backgroundColor = 'red';
//         led2.style.backgroundColor = 'green';
        
//     }

document.querySelector('#start').addEventListener('click',()=>{
    vco1.start();
    vco2.start();
});
document.querySelector('#stop').addEventListener('click',()=>{
    vco1.stop();
    vco2.stop();
});
vco1Leds = [
    document.querySelector('#vco1Led1'),
    document.querySelector('#vco1Led2'),
    document.querySelector('#vco1Led3'),
    document.querySelector('#vco1Led4')
];
document.querySelector('#modeVco1Button').addEventListener('click',() =>{
    let currentIndex = oscTypes.indexOf(vco1.type);
    console.log(currentIndex);

    let nextIndex = currentIndex + 1;
    
    if(currentIndex == 3) {
        nextIndex = 0;
    }

    vco1.type = oscTypes[nextIndex];

    vco1Leds.forEach(led => led.style.backgroundColor ='red');
    vco1Leds[nextIndex].style.backgroundColor = 'green';    
});

vco2Leds = [
    document.querySelector('#vco2Led1'),
    document.querySelector('#vco2Led2'),
    document.querySelector('#vco2Led3'),
    document.querySelector('#vco2Led4')
];
document.querySelector('#modeVco2Button').addEventListener('click',() =>{
    let currentIndex = oscTypes.indexOf(vco2.type);
    console.log(currentIndex);

    let nextIndex = currentIndex + 1;
    
    if(currentIndex == 3) {
        nextIndex = 0;
    }

    vco2.type = oscTypes[nextIndex];

    vco2Leds.forEach(led => led.style.backgroundColor ='red');
    vco2Leds[nextIndex].style.backgroundColor = 'green';    
});

