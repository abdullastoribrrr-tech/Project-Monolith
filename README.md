# Project-Monolith
Project monolith is the beginning of a new open source super secure custom open source phone that you can assemble in the comfort of your own home.
The first model (M1-#101#) will have a smartphone main PCB integrating a Raspberry Pi CM4, ESP32-P4 coprocessor, AMOLED touchscreen, dual MIPI cameras, cellular modem/SIM, fingerprint and motion sensors, audio, microSD, USB-C, and Li-Po charging/power regulation.
It will have a super secure OS that will protect your privacy and data while simultaneously being able to compete with older flagship phones in terms of performance and features.
AI features will also be added like object detection and image upscaling since the cameras will be 50 megapixels.

Info:

  ESP32-P4 + Raspberry Pi CM4 touchscreen smartphone — main PCB
  Form factor follows OnePlus Nord CE4 Lite 5G: 162.9 x 75.1 mm outline,
  6.67" AMOLED 1080x2400 120Hz FPC display, 50MP rear / 16MP front MIPI
  cameras, side fingerprint reader, 5500 mAh 1S Li-Po pack (via J_BAT),
  USB-C charging, cellular modem with SIM + antenna, speaker + mic.
  
   Architecture:
   - U_CM4 (CM4004032): Linux application processor, DSI display, rear CSI
     camera, I2S audio, USB-C OTG. Production carrier uses 2x Hirose
     DF40C-100DS-0.4V(51); the footprint below breaks out only the nets
     used on this phone carrier to SMT pads.
   - U_P4 (ESP32-P4NRW32): real-time coprocessor — touch, front CSI camera,
     sensors, microSD (SDMMC), SPI flash, fingerprint SPI, buttons, modem
     UART. Linked to CM4 over SPI + UART.
   - Power: USB-C -> ESD -> BQ25895 charger -> battery/system rails ->
     5 V buck (CM4 + audio) -> 3.3 V LDO (ESP32-P4 + logic).

Make sure to give me feedback since this is the first version and it isn't the best. You have the freedom of flashing any operating system on this but if you brick it, it won't be my fault!
