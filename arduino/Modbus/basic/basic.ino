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
  
  i++;
  
  // set word 0 of TX buffer to least-significant word of counter (bits 15..0)
  // xxxx xxxx 0000 0000 where 0 will be in transmit buffer word 0
  node.setTransmitBuffer(0, lowWord(i));
  
  // set word 1 of TX buffer to most-significant word of counter (bits 31..16)
  // 0000 0000 xxxx xxxx where 0 will be in transmit buffer word 1
  node.setTransmitBuffer(1, highWord(i));
  
  // slave: write TX buffer to 2 x 16-bit registers starting at register 0
  result = node.writeMultipleRegisters(0, 2);
  

  uint8_t startAddress = 2;
  uint8_t regRead = 6;
  // slave: read (6) 16-bit registers starting at register 2 to RX buffer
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
      Serial.
  }

  delay(1000);
}
