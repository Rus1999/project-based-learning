#include <ModbusMaster.h>
#include <SoftwareSerial.h>

// instantiate ModbusMaster object
ModbusMaster node;

SoftwareSerial modbusSerial(10, 11); // rx, tx respectively

void setup()
{
  Serial.begin(9600);

  modbusSerial.begin(9600);

  // communicate with Modbus slave ID 2 over Serial (port 0)
  node.begin(2, modbusSerial);
}


void loop()
{
  // unsigned int 32 bit
  static uint32_t i;
  uint8_t j, result;
  uint16_t data[6];
  static bool coilState = false;
  
  i++;
  coilState = !coilState;

  result = node.writeSingleCoil(0, coilState ? 1 : 0);
  result = node.writeSingleRegister(0, i);
  

  uint8_t startAddress = 0;
  uint8_t regRead = 1;
  result = node.readHoldingRegisters(startAddress, regRead);
  
  // do something with data if read is successful
  if (result == node.ku8MBSuccess)
  {
    for (j = 0; j < regRead; j++)
    {
      data[j] = node.getResponseBuffer(j);

      Serial.print("Reg");
      Serial.print(startAddress + j);
      Serial.print(": ");
      Serial.println(data[j]);
    }
      Serial.println("--------------------");
  }

  delay(1000);
}
