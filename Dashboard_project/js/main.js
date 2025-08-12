


document.addEventListener('input', function (e) {
    if (e.target.matches('#dataTable input')) {
        updateTableTotals();
    }
});

function updateTableTotals() {
    const table = document.getElementById('dataTable');
    const rows = table.querySelectorAll('tbody tr');
    const colTotals = [0, 0, 0];
    let grandTotal = 0;

    rows.forEach(row => {
        const inputs = row.querySelectorAll('input');
        let rowTotal = 0;
        inputs.forEach((input, index) => {
            const value = parseFloat(input.value) || 0;
            rowTotal += value;
            colTotals[index] += value;
        });
        row.querySelector('.row-total').textContent = rowTotal.toFixed(2);
        grandTotal += rowTotal;
    });

    const colTotalCells = table.querySelectorAll('tfoot .col-total');
    colTotals.forEach((total, i) => {
        colTotalCells[i].textContent = total.toFixed(2);
    });

    document.getElementById('grandTotal').textContent = grandTotal.toFixed(2);
}


updateTableTotals();
