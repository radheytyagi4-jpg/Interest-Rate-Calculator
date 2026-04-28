function calculate(principal, rate, time, type) {
  principal = Number(principal);
  rate = Number(rate);
  time = Number(time);

  if (isNaN(principal) || isNaN(rate) || isNaN(time)) {
    return null;
  }

  if (principal <= 0 || rate <= 0 || time <= 0) {
    return null;
  }

  var interest = 0;

  if (type === 'simple') {
    interest = (principal * rate * time) / 100;
  } else {
    interest = (principal * Math.pow((1 + rate / 100), time)) - principal;
  }

  return Math.round(interest * 100) / 100;
}

function runCalculator() {
  var principal = document.getElementById('principal').value;
  var rate = document.getElementById('rate').value;
  var time = document.getElementById('time').value;
  var type = document.getElementById('type').value;

  var interest = calculate(principal, rate, time, type);
  var total = Number(principal) + interest;

  var resultDiv = document.getElementById('result');
  resultDiv.style.display = 'block';
  resultDiv.innerHTML =
    'Interest: ₹' + interest.toFixed(2) +
    '<br>Total Amount: ₹' + total.toFixed(2);
}

module.exports = { calculate };