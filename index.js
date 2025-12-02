const fs = require('fs');
const convert = require('xml-js');
const protobuf = require('protobufjs');

// Charger la définition Protobuf depuis employee.proto
const root = protobuf.loadSync('employee.proto');
const EmployeeList = root.lookupType('Employees');

// Construire la liste d'employés
const jsonObject = {
  employee: [
    { id: 1, name: 'Ali', salary: 9000 },
    { id: 2, name: 'Kamal', salary: 22000 },
    { id: 3, name: 'Amal', salary: 23000 }
  ]
};

// Options pour xml-js
const options = { compact: true, spaces: 2 };

// ---------- JSON : encodage ----------
console.time('JSON encode');
const jsonData = JSON.stringify(jsonObject);
console.timeEnd('JSON encode');

// ---------- JSON : décodage ----------
console.time('JSON decode');
const jsonDecoded = JSON.parse(jsonData);
console.timeEnd('JSON decode');

// ---------- XML : encodage ----------
console.time('XML encode');
const xmlBody = convert.json2xml(jsonObject, options);
const xmlData = `<Employees>\n${xmlBody}\n</Employees>`;
console.timeEnd('XML encode');

// ---------- XML : décodage ----------
console.time('XML decode');
const xmlJson = convert.xml2json(xmlData, { compact: true });
const xmlDecoded = JSON.parse(xmlJson);
console.timeEnd('XML decode');

// ---------- Protobuf : encodage ----------
console.time('Protobuf encode');
const message = EmployeeList.create(jsonObject);
const buffer = EmployeeList.encode(message).finish();
console.timeEnd('Protobuf encode');

// ---------- Protobuf : décodage ----------
console.time('Protobuf decode');
const decodedMessage = EmployeeList.decode(buffer);
const protoDecoded = EmployeeList.toObject(decodedMessage);
console.timeEnd('Protobuf decode');

// ---------- Écriture des fichiers ----------
fs.writeFileSync('data.json', jsonData);
fs.writeFileSync('data.xml', xmlData);
fs.writeFileSync('data.proto', buffer);

// ---------- Mesure des tailles ----------
console.log(`Taille de 'data.json' : ${fs.statSync('data.json').size} octets`);
console.log(`Taille de 'data.xml'  : ${fs.statSync('data.xml').size} octets`);
console.log(`Taille de 'data.proto': ${fs.statSync('data.proto').size} octets`);
