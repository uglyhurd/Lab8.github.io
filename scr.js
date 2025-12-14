
    
    let numbers = document.querySelectorAll('.info-block h1');

    window.addEventListener('scroll', function() {
        numbers.forEach(function(num) {
            if (num.getBoundingClientRect().top < window.innerHeight && !num.classList.contains('done')) {
                
                num.classList.add('done'); 
                
                let originalText = num.innerText; 
                let target = parseInt(originalText); 
                let current = 0;
                let step = Math.ceil(target / 50); 

                if(step === 0) step = 1; 

                let timer = setInterval(function() {
                    current += step; 

                    if (current >= target) {
                        num.innerText = originalText; 
                        clearInterval(timer);
                    } else {
                        num.innerText = current; 
                    }
                }, 40); 
            }
        });
    });
