const fuelCategories = [
    { fuel: 'benzin', unit: 'l', price: 36.5, limit: [5.5, 7.0, 8.5, 10.0] },
    { fuel: 'nafta', unit: 'l', price: 35.9, limit: [4.5, 6.0, 7.5, 9.0] },
    { fuel: 'lpg', unit: 'l', price: 17.5, limit: [7.0, 8.5, 10.5, 12.5] },
    { fuel: 'elektro', unit: 'kWh', price: 6.5, limit: [14.0, 17.0, 20.0, 24.0] }
];

console.log(fuelCategories.find(function(obj) { return obj.fuel === 'benzin'; }));
console.log(fuelCategories.find(obj => obj.fuel === 'nafta'));

let trip = {
    car: '',
    fuel: '',
    liters: 0,
    distance: 0,

    hundredKm: function(d) {
        return d / 100;
    },
    consumption: function(l = this.liters, d = this.distance) {
        return (l / this.hundredKm(d)).toFixed(2);
    },
    cost: function() {
        let category = fuelCategories.find(obj => obj.fuel === this.fuel);
        return (this.liters * category.price).toFixed(0);
    },

    rating: function() {
        let cons = parseFloat(this.consumption());
        let category = fuelCategories.find(obj => obj.fuel === this.fuel);
        if (isNaN(cons) || cons <= 0 || this.distance <= 0) return 'špatné zadání';
        if (cons < category.limit[0]) return 'velmi úsporná jízda';
        if ((cons >= category.limit[0]) && (cons < category.limit[1])) return 'úsporná jízda';
        if ((cons >= category.limit[1]) && (cons < category.limit[2])) return 'běžná spotřeba';
        if ((cons >= category.limit[2]) && (cons < category.limit[3])) return 'vyšší spotřeba';
        return 'velmi vysoká spotřeba';
    }
};

console.log(trip.consumption(15, 250));
trip.car = 'Škoda Octavia';
trip.fuel = 'benzin';
trip.liters = 15;
trip.distance = 250;
console.log(trip);
console.log(trip.consumption());
console.log(trip.rating());

document.getElementById('calc').addEventListener('click', function() {
    trip.car = document.getElementById('car').value;
    trip.fuel = document.getElementById('fuel').value;
    trip.liters = Number(document.getElementById('liters').value);
    trip.distance = Number(document.getElementById('distance').value);

    let category = fuelCategories.find(obj => obj.fuel === trip.fuel);
    let resultRating = trip.rating();

    if (resultRating === 'špatné zadání') {
        document.getElementById('result').innerHTML = 'Špatné zadání – zadej kladná čísla.';
    } else {
        document.getElementById('result').innerHTML =
            `${trip.car ? `${trip.car}: ` : ''}${trip.consumption()} ${category.unit}/100 km • Cena: ${trip.cost()} Kč (${resultRating})`;
    }
});
