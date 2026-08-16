const wynik_avg = document.getElementById('wynik-avg');
const btn = document.querySelector('button');
const input = document.querySelector('input');
const wynik_ocen = document.getElementById('wynik-wypisanych-ocen');

const oceny = [];

function usuwanie() {
    wynik_ocen.textContent = '';
    oceny.filter((ocena, index) => {
        let span = document.createElement('span');
        span.textContent = ocena;    
        span.classList.add('ocena-item');
        wynik_ocen.appendChild(span);
        
        span.addEventListener('click', () => {
            oceny.splice(index, 1);
            usuwanie();
            srednia();
        })
    })
    
}

function srednia() {
    let suma = 0;
    oceny.forEach((ocena) => {
        suma += ocena;
    })
    wynik_avg.style.animation = 'none';
    let srednia = suma / oceny.length;
    if(isNaN(srednia)) {
        wynik_avg.style.color = '#3B82F6';
        wynik_avg.textContent = '???';
    } else {
        wynik_avg.offsetHeight;
        
        wynik_avg.style.animation = 'pojawianie 2s ease-in-out'
        wynik_avg.style.animationDuration = '0.3s';
        wynik_avg.textContent = srednia.toFixed(2);
    }
}

function dodajOcene() {
    let ocena = Number(input.value);
    if(!isNaN(ocena) && input.value !== '') {
        oceny.push(ocena);
        input.value = '';
        usuwanie()
        srednia();
        console.log(oceny);
    } else {
        alert('Podaj poprawne wartości');
    }
}

btn.addEventListener('click', dodajOcene);

input.addEventListener('keydown', (e) => {
    if(e.key === 'Enter') {
        dodajOcene();
    }
})