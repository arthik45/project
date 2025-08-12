const customerCtx = document.getElementById('customerChart').getContext('2d');

    new Chart(customerCtx, {
        type: 'bar',
        data: {
            labels: ['Customers', 'Total Purchase', 'Total Sales', 'Total Quotations', 'Total Chit'],
            datasets: [{
                label: 'Values',
                data: [0, 0, 6500000, 0, 0], 
                backgroundColor: [
                    'transparent',  
                    'transparent',  
                    '#27ae60',      
                    'transparent',  
                    'transparent'   
                ],
                borderColor: [
                    'transparent',
                    'transparent',
                    '#27ae60',
                    'transparent',
                    'transparent'
                ],
                borderWidth: 1
            }]
        },
        options: { 
            responsive: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    grid: { display: false }
                },
                y: {
                    beginAtZero: true
                }
            }
        }
    });


const salesCtx = document.getElementById('salesChart').getContext('2d');

new Chart(salesCtx, {
    type: 'bar',
    data: {
        labels: ['Gold stock', 'Silver stock', 'Old Gold stock', 'Old Silver stock'],
        datasets: [{
            label: 'Sales',
            data: [120, 150, 100, 90], 
            backgroundColor: [
                'rgba(255, 215, 0, 0.8)', 
                'rgba(192, 192, 192, 0.8)', 
                'rgba(218, 165, 32, 0.8)', 
                'rgba(169, 169, 169, 0.8)'  
            ],
        }],
    },
    options: { 
        responsive: true,
        scales: {
            y: { beginAtZero: true }
        }
    }
});


const ctx = document.getElementById('salesValueChart').getContext('2d');

new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'],
        datasets: [
            {
                label: 'Gold Sales', 
                data: [7, 8, 8, 9, 9, 9, 10, 12, 14, 14, 15, null],
                borderColor: 'yellow',
                backgroundColor: 'yellow',
                fill: false,
                tension: 0.4,
                pointBackgroundColor: 'lightblue'
            },
            {
                label: 'Silver Sales', 
                data: [7, 9, 6, null, 10, 11, 9, null, null, null, 10, null],
                borderColor: 'gray',
                backgroundColor: 'gray',
                fill: false,
                tension: 0.4,
                pointBackgroundColor: 'blue'
            }
        ]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                display: true,
                position: 'top'
            }
        },
        scales: {
            y: {
                min: 6,
                max: 16
            }
        }
    }
});

