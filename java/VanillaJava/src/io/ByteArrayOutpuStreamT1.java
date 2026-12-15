package io;

import java.io.ByteArrayOutputStream;
import java.util.Arrays;

public class ByteArrayOutpuStreamT1 {
    public static void main(String[] args) throws Exception {
        ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream();

        String meName = "Punyarit Klaphachon";

        byteArrayOutputStream.write(meName.getBytes());

        System.out.println(byteArrayOutputStream.toString());

        byte[] meNameByArray = byteArrayOutputStream.toByteArray();

        System.out.println(Arrays.toString(meNameByArray));

        for (byte b : meNameByArray) {
            System.out.println((char) b + " (" + b + ")");
        }
    }
}
