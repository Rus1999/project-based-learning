const decInput = document.getElementById('dec-input');
const hexInput = document.getElementById('hex-input');
const biInput = document.getElementById('bi-input');

const globWarn = document.getElementById('glob-warn');
const decWarn = document.getElementById('dec-warn');
const hexWarn = document.getElementById('hex-warn');
const biWarn = document.getElementById('bi-warn');

decWarn.innerText = "";

const INPUT_MAP = {
  "dec-input": {
    reg: /[^\d]/g,
    warnEl: decWarn,
    warnMessage: "Only decimal number allow (0-9)",
    clearOtherInputs() {
      biInput.value = "";
      hexInput.value = "";
    },
    convert(decVal) {
      biInput.value = decToBinary(BigInt(decVal));
      hexInput.value = decToHex(BigInt(decVal));
    }
  },
  "hex-input": {
    reg: /[^0-9a-f]/ig,
    warnEl: hexWarn,
    warnMessage: "Only hexidecimal number allow (0-9 and A-F (case-insensitive))",
    clearOtherInputs() {
      decInput.value = "";
      biInput.value = "";
    },
    convert(hexVal) {
      decInput.value = hexToDec(hexVal);
      biInput.value = decToBinary(BigInt(decInput.value));
    }
  },
  "bi-input": {
    reg: /[^0-1]/g,
    warnEl: biWarn,
    warnMessage: "Only binary number allow (0 and 1)",
    clearOtherInputs() {
      decInput.value = "";
      hexInput.value = "";
    },
    convert(binVal) {
      decInput.value = binaryToDec(binVal);
      hexInput.value = decToHex(BigInt(decInput.value))
    }
  }
}

function checkInput() {
  if (this.value.length >= 100) {
    globWarn.innerText = "Your number is too big or your text is too long";
  } else {
    globWarn.innerText = "";
  }

  const config = INPUT_MAP[this.id];

  const reg = config.reg;
  let inputText = this.value;
  let newText = "";

  if (inputText.search(reg) != -1) {
    config.warnEl.innerText = config.warnMessage;

    newText = inputText.replaceAll(reg, "");

    this.value = newText;
  } else {
    config.warnEl.innerText = "";
    globWarn.innerText = "";
    decWarn.innerText = "";
    hexWarn.innerText = "";
    biWarn.innerText = "";
  }

  inputText = this.value;

  if (inputText === "") {
    config.clearOtherInputs();
    return;
  }

  config.convert(inputText);
}


function decToBinary(decVal = 0n, fullBinary = "") {
  if (decVal / 2n === 0n) {
    return (decVal % 2n) + fullBinary;
  }

  fullBinary = (decVal % 2n) + fullBinary;
  return decToBinary((decVal / 2n), fullBinary);
}

function decToHex(decVal = 0n, fullHex = "") {
  switch (decVal % 16n) {
    case 10n:
      hexChar = "A";
      break;
    case 11n:
      hexChar = "B";
      break;
    case 12n:
      hexChar = "C";
      break;
    case 13n:
      hexChar = "D";
      break;
    case 14n:
      hexChar = "E";
      break;
    case 15n:
      hexChar = "F";
      break;
    default:
      hexChar = String(decVal % 16n);
  }

  // exit condition & when 0 is entered
  if (decVal / 16n === 0n) {
    return hexChar + fullHex;
  }

  fullHex = hexChar + fullHex;
  return decToHex((decVal / 16n), fullHex);
}

function binaryToDec(binaryStrInput, decVal = 0n) {

  let binStr = binaryStrInput.length - 1;

  let exponentVal = 0n;

  for (let i = binStr; i >= 0; i--) {
    decVal += BigInt(binaryStrInput[i]) * (2n ** exponentVal);
    exponentVal++;
  }

  return decVal;
}

function hexToDec(hexStrInput, decVal = 0n) {
  let hexStr = hexStrInput.length - 1;

  let exponentVal = 0n;

  let hexChar = "";

  for (let i = hexStr; i >= 0; i--) {

    let hexToDecVal = 0n;

    switch (hexStrInput[i].toUpperCase()) {
      case "A":
        hexToDecVal = 10n;
        break;
      case "B":
        hexToDecVal = 11n;
        break;
      case "C":
        hexToDecVal = 12n;
        break;
      case "D":
        hexToDecVal = 13n;
        break;
      case "E":
        hexToDecVal = 14n;
        break;
      case "F":
        hexToDecVal = 15n;
        break;
      default:
        hexToDecVal = BigInt(hexStrInput[i]);
    }

    decVal += hexToDecVal * (16n ** exponentVal);
    exponentVal++;
  }

  return decVal;

}


decInput.addEventListener("input", checkInput);
hexInput.addEventListener("input", checkInput);
biInput.addEventListener("input", checkInput);