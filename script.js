function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

function hitungDiskon() {
    const harga = parseFloat(document.getElementById('harga').value) || 0;
    const diskon = parseFloat(document.getElementById('diskon').value) || 0;
    
    if (harga <= 0 || diskon < 0 || diskon > 100) {
        return;
    }
    
    const nilaiDiskon = (harga * diskon) / 100;
    const hargaAkhir = harga - nilaiDiskon;
    
    document.getElementById('hargaAwal').textContent = formatCurrency(harga);
    document.getElementById('nilaiDiskon').textContent = formatCurrency(nilaiDiskon);
    document.getElementById('hargaAkhir').textContent = formatCurrency(hargaAkhir);
    
    document.getElementById('result').classList.remove('hidden');
}

// Auto calculate on input
document.getElementById('harga').addEventListener('input', hitungDiskon);
document.getElementById('diskon').addEventListener('input', hitungDiskon);

// Calculate on load
window.addEventListener('load', hitungDiskon);