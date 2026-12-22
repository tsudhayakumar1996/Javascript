const shop = 'Chennai Store';

function sell() {
  const item = 'phone';
  console.log('A:', shop);
  console.log('B:', item);
}

sell();
console.log('C:', shop);
console.log('D:', item);

// A: Chennai Store
// B: phone
// C: Chennai Store
// ReferenceError: item is not defined

// --------------------------------------

const country = 'India';

function state() {
  const stateName = 'Tamil Nadu';

  function district() {
    const districtName = 'Kanyakumari';
    console.log('district sees:', districtName, stateName, country);
  }

  district();
  console.log('state sees:', stateName, country);
}

state();
console.log('global sees:', country);

// district sees: Kanyakumari, Tamil Nadu, India
// state sees: Tamil Nadu, India
// global sees: India