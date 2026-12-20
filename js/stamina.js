export function stamina() {
    const staminaBtn = document.getElementById('staminaBtn');
    const staminaFill = document.getElementById('staminaFill')

    let staminaValue = 100
    staminaBtn.addEventListener('pointerdown', consumeStamina)
    document.addEventListener('keydown', (e) => {
        if (e.code === 'ShiftLeft'  && !e.repeat) {
            clearInterval(rechargingTime)
            consumeStamina();
        }
    });

    staminaBtn.addEventListener('pointerup', rechargingStamina)
    document.addEventListener('keyup', (e) => {
        if (e.code === 'ShiftLeft' && !e.repeat) {
            clearInterval(holdingTime)
            rechargingStamina();
        }
    });

    let holdingTime = 0;
    function consumeStamina() {
        clearInterval(holdingTime)
        clearInterval(rechargingTime)

        staminaFill.style.backgroundColor = "var(--color-accent)"
        updateStaminaInterface(true)
        holdingTime = setInterval(()=>{        
            if (staminaValue >=0) {
                updateStaminaInterface(true)
                staminaValue -= 1
            }
        }, 50)
        
    }

    let rechargingTime = 0;
    function rechargingStamina() {
        clearInterval(holdingTime)
        clearInterval(rechargingTime)

        staminaFill.style.backgroundColor = "#fff"
        updateStaminaInterface(false)
        if (staminaValue < 100) {
            rechargingTime = setInterval(()=>{        
                staminaValue += 1
                updateStaminaInterface(false)

                if (staminaValue >= 100 ) {clearInterval(rechargingTime)}
            }, 100)
        }
        clearInterval(holdingTime)
    }

    function updateStaminaInterface(isRunning) {
        const staminaValueInterface = document.getElementById('staminaValueInterface')
        const staminaFill = document.getElementById('staminaFill')
        const staminaValueVelocityInterface = document.getElementById('staminaVelocityInterface')
        const staminaWallkingInterface = document.getElementById('staminaWallkingInterface')
        const staminaRunInterface = document.getElementById('staminaRunInterface')

        staminaValueInterface.textContent = staminaValue
        staminaFill.style.width = `${staminaValue}%`;
        staminaValueVelocityInterface.textContent = isRunning ? '10' : '5'
        staminaWallkingInterface.textContent = isRunning ? 'False' : 'True'
        staminaRunInterface.textContent = isRunning ? 'True' : 'False'
    }
}