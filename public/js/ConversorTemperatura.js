class ConversorTemperatura extends HTMLElement {
    constructor() {
        super();
        
        const shadow = this.attachShadow({ mode: 'open' });
        
        this.formato = this.getAttribute('formato') || 'C-F';
        
        let titulo = this.formato === 'C-F' ? 'Celsius a Fahrenheit' : 'Fahrenheit a Celsius';
        let unidad = this.formato === 'C-F' ? '°C' : '°F';
        
        shadow.innerHTML = `
            <link rel="stylesheet" href="./public/vendor/bootstrap/css/bootstrap.min.css">
            
            <div class="card">
                <div class="card-header bg-primary text-white">
                    <h5>${titulo}</h5>
                </div>
                <div class="card-body">
                    <label class="form-label">Temperatura (${unidad}):</label>
                    <input type="number" class="form-control mb-3" id="temp" placeholder="Ingrese valor">
                    
                    <button class="btn btn-primary w-100" id="btn">Convertir</button>
        
                    <div id="result" class="mt-3" style="display:none;"></div>
                </div>
            </div>
        `;

        const btn = shadow.getElementById('btn');
        const temp = shadow.getElementById('temp');
        const result = shadow.getElementById('result');

        btn.onclick = () => {
            let valor = parseFloat(temp.value);

            if (isNaN(valor)) {
                result.style.display = 'block';
                result.innerHTML = '<div class="alert alert-danger">Ingrese un número</div>';
                return;
            }

            let res;
            let de;
            let a;

            if (this.formato === 'C-F') {
                res = (valor * 9 / 5) + 32;
                de = '°C';
                a = '°F';
            } else if(this.formato === 'F-C'){
                res = (valor - 32) * 5 / 9;
                de = '°F';
                a = '°C';
            }

            result.style.display = 'block';
            result.innerHTML = `
                <div class="alert alert-success">
                    <strong>${valor.toFixed(2)} ${de}</strong> = <strong>${res.toFixed(2)} ${a}</strong>
                </div>
            `;
        };
    }
}

customElements.define('conversor-temperatura', ConversorTemperatura);