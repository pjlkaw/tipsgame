
// Stamina
const staminaBtn = document.getElementById('staminaBtn');
const staminaBar = document.getElementById('staminaBar')
const staminaFill = document.getElementById('staminaFill')

let staminaValue = 100
staminaBtn.addEventListener('pointerdown', consumeStamina)
staminaBtn.addEventListener('keydown', (e) => {
    if (e.key === 'ShiftLeft') {
        consumeStamina()
    }
})

staminaBtn.addEventListener('pointerup', rechargingStamina)


let holdingTime = 0;
function consumeStamina() {
    clearInterval(holdingTime)

    staminaFill.style.backgroundColor = "var(--color-accent)"
    holdingTime = setInterval(()=>{        
        if (staminaValue >=0) {
            updateStaminaInterface()
            staminaValue -= 1
        }
    }, 100)
    
}

let rechargingTime = 0;
function rechargingStamina() {
    clearInterval(rechargingTime)

    staminaFill.style.backgroundColor = "#fff"
    if (staminaValue < 100) {
        rechargingTime = setInterval(()=>{        
            staminaValue += 1
            updateStaminaInterface()

            if (staminaValue >= 100 ) {clearInterval(rechargingTime)}
        }, 100)
    }
    clearInterval(holdingTime)
}

function updateStaminaInterface() {
    const staminaValueInterface = document.getElementById('staminaValueInterface')
    // const staminaValueVelocityInterface = document.getElementById('staminaVelocityInterface')
    // const staminaWallkingInterface = document.getElementById('staminaWalkingInterface')
    // const staminaRunInterface = document.getElementById('staminaRunInterface')

    staminaValueInterface.textContent = staminaValue
    // staminaValueVelocityInterface.textContent = '10'
    // staminaWallkingInterface.textContent = 'False'
    // staminaRunInterface.textContent ='True'
}
