import { limitNumbers } from './function.js';

const numberTarjet = document.getElementById('tarjetNumber');
const spanName = document.getElementById('spanName');
const spanDate = document.getElementById('spanDate');
const spanCvc = document.getElementById('spanCvc');
const userName = document.getElementById('userName');
const numberCard = document.getElementById('numberCard');
const errorTarjetN = document.getElementById('errorNumbersT');
const inputMonth = document.getElementById('inputMonth');
const inputYear = document.getElementById('inputYear');
const errorMonthYear = document.getElementById('errorMonthYear');
const inputCvv = document.getElementById('cvv');
const errorCvv = document.getElementById('errorCvv');
const buttonConfirm = document.getElementById('buttonConfirm');
const formCompleted = document.getElementById('completed');
const buttonCompleted = document.getElementById('buttonCompleted');
const userForm = document.getElementById('userForm');

formCompleted.classList.add('hidden');
userForm.classList.remove('hidden');

buttonConfirm.addEventListener('click', validarTarjeta);
buttonCompleted.addEventListener('click', clearButton);

numberCard.addEventListener('input', limitarTarjeta);
inputMonth.addEventListener('input', limitarMes);
inputYear.addEventListener('input', limitarYear);
inputCvv.addEventListener('input', limitarCvv);

//en esta parte va el cambio de borde rojo al escribir
numberCard.addEventListener('input', quitarErrorNumber);
inputMonth.addEventListener('input', quitarErrorMes);
inputYear.addEventListener('input', quitarErrorYear);
inputCvv.addEventListener('input', quitarErrorCvv);
userName.addEventListener('input', agregarName);
inputMonth.addEventListener('input', cambiarFecha);
inputYear.addEventListener('input', cambiarFecha);

function quitarErrorNumber() {
  console.log('valor ingresado');
  errorTarjetN.classList.remove('active');
  numberCard.classList.remove('border_error');
}

function quitarErrorMes() {
  errorMonthYear.classList.remove('active');
  inputMonth.classList.remove('border_error');
}

function quitarErrorYear() {
  inputYear.classList.remove('border_error');
}

function quitarErrorCvv() {
  errorCvv.classList.remove('active');
  inputCvv.classList.remove('border_error');
}

///////////////////////////////////////////////////////

function limitarCvv() {
  const cvvNormalized = limitNumbers(inputCvv.value, 3);
  inputCvv.value = cvvNormalized;
  spanCvc.textContent = cvvNormalized;
}

function limitarYear() {
  inputYear.value = limitNumbers(inputYear.value, 2);
}

function limitarMes() {
  inputMonth.value = limitNumbers(inputMonth.value, 2);
}

function limitarTarjeta() {
  let value = numberCard.value;

  value = value.replace(/\D/g, '');

  value = limitNumbers(value, 16);

  value = value.replace(/(\d{4})/g, '$1 ').trim();
  numberTarjet.value = value;
  numberCard.value = value;
}

function agregarName() {
  let value = userName.value;
  value = value.replace(/[0-9]/g, '');
  userName.value = value;
  spanName.textContent = value;
}

function cambiarFecha() {
  spanDate.textContent = inputMonth.value + '/' + inputYear.value;
}

function validarTarjeta(event) {
  event.preventDefault();
  console.log('estas realizando click');
  let isValid = true;

  if (!userName.value) {
    userName.classList.add('border_error');
    isValid = false;
  }

  if (!numberCard.value) {
    console.log('ingrese un valor');
    errorTarjetN.classList.add('active');
    numberCard.classList.add('border_error');
    isValid = false;
  }

  if (!inputMonth.value || !inputYear.value) {
    errorMonthYear.classList.add('active');
    inputMonth.classList.add('border_error');
    inputYear.classList.add('border_error');
    isValid = false;
  }

  if (!inputCvv.value) {
    errorCvv.classList.add('active');
    inputCvv.classList.add('border_error');
    isValid = false;
  }
  if (!isValid) {
    return;
  }
  formCompleted.classList.remove('hidden');
  userForm.classList.add('hidden');
}

function clearButton() {
  console.log('estas realizando click');
  userName.value = '';
  numberCard.value = '';
  inputMonth.value = '';
  inputYear.value = '';
  inputCvv.value = '';
  numberTarjet.value = '0000 0000 0000 0000';
  spanName.textContent = 'Jane Appleseed';
  spanDate.textContent = '00/00';
  spanCvc.textContent = '000';
  formCompleted.classList.add('hidden');
  userForm.classList.remove('hidden');
}
