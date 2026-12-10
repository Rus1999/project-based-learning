#include <ModbusRTUSlave.h>
#include <SoftwareSerial.h>

SoftwareSerial modbusSerial(10, 11); // rx, tx
ModbusRTUSlave modbus(modbusSerial);

bool coils[4];
bool discreteInputs[4];
uint16_t holdingRegisters[4];
uint16_t inputRegisters[4];

void setup() {
  pinMode(LED_BUILTIN, OUTPUT);

  Serial.begin(9600);

  modbus.configureCoils(coils, 4);
  modbus.configureDiscreteInputs(discreteInputs, 4);
  modbus.configureHoldingRegisters(holdingRegisters, 4);
  modbus.configureInputRegisters(inputRegisters, 4);

  modbusSerial.begin(9600);
  modbus.begin(1, 9600, SERIAL_8N1);

  inputRegisters[0] = 777;
  inputRegisters[1] = 1999;
}

void loop() {

  static uint16_t i = 0;
  static bool discreteInputState = false;

  if (i > 7) {
    i = 0;
  } else {
    i++;
  }

  discreteInputState = !discreteInputState;

  inputRegisters[0] = i;
  discreteInputs[0] = discreteInputState;

  modbus.poll();

  // master set coil 1 to ON/OFF built in led
  digitalWrite(LED_BUILTIN, coils[0] ? HIGH : LOW);

  // master set holding register
  static uint16_t lastSetpoint = 0;
  if (holdingRegisters[0] != lastSetpoint) {
    lastSetpoint = holdingRegisters[0];
    Serial.print("New setpoint form Master (REG 0): ");
    Serial.println(lastSetpoint);
  }

}