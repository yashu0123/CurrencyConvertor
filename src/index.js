const currencyFirstEl = document.getElementById('currency_first');
const currencySecondEl = document.getElementById('currency_second');
const amountFirstEl = document.getElementById('amount_first');
const amountSecondEl = document.getElementById('amount_second');
const exchangeRateEl = document.getElementById('exchange-rate');

function updateRate() {

    async function fetchExchangeRate() {
        try {
        const response = await fetch(`https://v6.exchangerate-api.com/v6/53dfc273070f11f3a6d191e2/latest/${currencyFirstEl.value}`);
        
        const data = await response.json();
        //console.log(data.conversion_rates);
        return data.conversion_rates[currencySecondEl.value];
        }catch (error) {
            console.log('Error fetching exchange rate:',error);
    }
    }
    fetchExchangeRate().then(rate => {
       // console.log(rate);
        exchangeRateEl.textContent = `1 ${currencyFirstEl.value} = ${rate} ${currencySecondEl.value}`;
        amountSecondEl.value = (amountFirstEl.value * rate).toFixed(2);
    });
}

currencyFirstEl.addEventListener("change",() => {
    updateRate();
});

currencySecondEl.addEventListener("change",() => {
    updateRate();
});

amountFirstEl.addEventListener("input",() => {
    updateRate();
});

amountSecondEl.addEventListener("input",() => {
    updateRate();
}); 