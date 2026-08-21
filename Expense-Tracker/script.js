document.addEventListener('DOMContentLoaded', () => {
   const expenseForm = document.getElementById('expense-form');
   const monthSelect = document.getElementById('month');
   const yearsSelect = document.getElementById('year');
   const amountInput = document.getElementById('amount');
   const expenseChartCtx = document.getElementById('expense-chart');
   let selectedMonth;
   let selectedYear;
   let myChart;


   //Generate year options dynamically
   for (let year = 2020; year <= 2040; year++) {
    const option = document.createElement('option');
    option.value = year;
    option.textContent = year;
    yearsSelect.appendChild(option);
   }

   //Initialize expenses object with categories

   const expenses = { 
    January:{Housing: 0, Transportation: 0, Food: 0, Utilities: 0, Healthcare: 0, Savings: 0, Entertainment: 0, Miscellaneous: 0},
    February:{Housing: 0, Transportation: 0, Food: 0, Utilities: 0, Healthcare: 0, Savings: 0, Entertainment: 0, Miscellaneous: 0},
    March:{Housing: 0, Transportation: 0, Food: 0, Utilities: 0, Healthcare: 0, Savings: 0, Entertainment: 0, Miscellaneous: 0},
    April:{Housing: 0, Transportation: 0, Food: 0, Utilities: 0, Healthcare: 0, Savings: 0, Entertainment: 0, Miscellaneous: 0},
    May:{Housing: 0, Transportation: 0, Food: 0, Utilities: 0, Healthcare: 0, Savings: 0, Entertainment: 0, Miscellaneous: 0},
    June:{Housing: 0, Transportation: 0, Food: 0, Utilities: 0, Healthcare: 0, Savings: 0, Entertainment: 0, Miscellaneous: 0},
    July:{Housing: 0, Transportation: 0, Food: 0, Utilities: 0, Healthcare: 0, Savings: 0, Entertainment: 0, Miscellaneous: 0},
    August:{Housing: 0, Transportation: 0, Food: 0, Utilities: 0, Healthcare: 0, Savings: 0, Entertainment: 0, Miscellaneous: 0},
    September:{Housing: 0, Transportation: 0, Food: 0, Utilities: 0, Healthcare: 0, Savings: 0, Entertainment: 0, Miscellaneous: 0},
    October:{Housing: 0, Transportation: 0, Food: 0, Utilities: 0, Healthcare: 0, Savings: 0, Entertainment: 0, Miscellaneous: 0},
    November:{Housing: 0, Transportation: 0, Food: 0, Utilities: 0, Healthcare: 0, Savings: 0, Entertainment: 0, Miscellaneous: 0},
    December:{Housing: 0, Transportation: 0, Food: 0, Utilities: 0, Healthcare: 0, Savings: 0, Entertainment: 0, Miscellaneous: 0},
   };

    // Load expenses
    function getExpensesFromLocalStorage(month, year) {
        const key = `${month}-${year}`;
        return JSON.parse(localStorage.getItem(key)) || {};
    }

    // Save expenses
      function saveExpensesToLocalStorage(month, year) {
        const key = `${month}-${year}`;
        localStorage.setItem(key, JSON.stringify(expenses[month]));
    }

    // Get selected month and year
   function getSelectedMonthYear() {
    selectedMonth = monthSelect.value;
    selectedYear = yearsSelect.value;
        console.log(selectedMonth, selectedYear, category, amount);

    if (!selectedMonth || !selectedYear) {
        alert ('Month or Year not selected');
        return;
    }

    if (!expenses[selectedMonth]) {
        expenses[selectedMonth] = {Housing: 0, Transportation: 0, Food: 0, Utilities: 0, Healthcare: 0, Savings: 0, Entertainment: 0, Miscellaneous: 0};
    }

   }

    //Update Chart
   function updateChart() {
    getSelectedMonthYear();

     const expenseData = getExpensesFromLocalStorage(selectedMonth, selectedYear);
    Object.assign(expenses[selectedMonth], expenseData);

    const ctx = expenseChartCtx.getContext('2d');

    if (myChart) {
        myChart.destroy();
    }

    myChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(expenses[selectedMonth]),
                datasets: [{
                    data: Object.values(expenses[selectedMonth]),
                     backgroundColor: [
                            '#FF6384',// Housing
                            '#36A2EB',// Transportation
                            '#FFCE56',// Food
                            '#4BC0C0',// Utilities
                            '#9966FF',// Healthcare
                            '#40ff79',// Savings
                            '#C9CBCF',// Entertainment
                            '#ff63d3' // Miscellaneous  

                        ],
                    }]
                },
                 options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            display: true,
                            position: 'top',
                        },
                        tooltip: {
                            callbacks: {
                                label: function(tooltipItem) {
                                     return `${tooltipItem.label}: $${tooltipItem.raw}`;
                                    }
                                }
                            }
                        }
                    }
                });
            };

   // Handle form submission
   function handlesubmit(event) {
    event.preventDefault();
    getSelectedMonthYear();


    const category = event.target.category.value;
    const amount = parseFloat(event.target.amount.value);
    const currentAmount = expenses[selectedMonth][category] || 0;

    if (amount > 0) {
        expenses[selectedMonth][category] = currentAmount + amount;
    } else if (amount < 0 && currentAmount >= Math.abs(amount)) {
        expenses[selectedMonth][category] = currentAmount + amount;
    } else {
        alert('Invalid amount: Cannot reduce the category below zero.');
    }

    saveExpensesToLocalStorage(selectedMonth, selectedYear);
    amountInput.value = '';
    updateChart();
}


   expenseForm.addEventListener('submit', handlesubmit);
   monthSelect.addEventListener('change', updateChart);
   yearsSelect.addEventListener('change', updateChart);

   // Set default month and year based on current month and year 
   function setDefaultMonthYear() {
    const now = new Date();
    const initialMonth = now.toLocaleDateString('default', { month: 'long'});
    const initialYear = now.getFullYear();
    monthSelect.value = initialMonth;
    yearsSelect.value = initialYear;
   }

   setDefaultMonthYear();
   updateChart();
   
});