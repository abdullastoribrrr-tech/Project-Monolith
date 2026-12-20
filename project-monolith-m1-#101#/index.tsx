export default () => (
  <board
    width="75.1mm"
    height="162.9mm"
    layers={4}
    thickness="1.2mm"
    borderRadius="3mm"
    title="ESP32-P4-CM4-NordCE4Lite-Phone"
    autorouter="auto"
    routeRemaining={true}
    schAutoLayoutEnabled={true}
  >
    <net name="GND" isGroundNet />
    <net name="VBUS" isPowerNet />
    <net name="VBAT" isPowerNet />
    <net name="VSYS_5V" isPowerNet />
    <net name="VCC_3V3" isPowerNet />

    {/* ================= POWER ENTRY / CHARGER ================= */}
    {/* USB-C 16-contact mid-mount receptacle + shell pads (pins 17/18) */}
    <chip
      name="J_USB"
      manufacturerPartNumber="TYPE-C-16PIN"
      pcbX={0}
      pcbY={-78}
      footprint={
        <footprint>
          {Array.from({ length: 16 }, (_, i) => (
            <smtpad key={i} portHints={[`${i + 1}`]} pcbX={`${-4.875 + i * 0.65}mm`} pcbY="0mm" width="0.3mm" height="1mm" shape="rect" />
          ))}
          <smtpad portHints={["17"]} pcbX="-6.5mm" pcbY="0mm" width="1.2mm" height="1.6mm" shape="rect" />
          <smtpad portHints={["18"]} pcbX="6.5mm" pcbY="0mm" width="1.2mm" height="1.6mm" shape="rect" />
          <silkscreenpath route={[{ x: -7, y: -1.8 }, { x: 7, y: -1.8 }, { x: 7, y: 1.8 }, { x: -7, y: 1.8 }, { x: -7, y: -1.8 }]} />
        </footprint>
      }
      pinLabels={{
        pin1: "GND_A", pin2: "VBUS_A", pin3: "CC1", pin4: "DP_A", pin5: "DM_A", pin6: "SBU1",
        pin7: "VBUS_A2", pin8: "GND_A2", pin9: "GND_B", pin10: "VBUS_B", pin11: "CC2", pin12: "DM_B",
        pin13: "DP_B", pin14: "SBU2", pin15: "VBUS_B2", pin16: "GND_B2", pin17: "SHELL_L", pin18: "SHELL_R",
      }}
      externallyConnectedPins={[
        ["GND_A", "GND_A2", "GND_B", "GND_B2", "SHELL_L", "SHELL_R"],
        ["VBUS_A", "VBUS_A2", "VBUS_B", "VBUS_B2"],
        ["DP_A", "DP_B"],
        ["DM_A", "DM_B"],
      ]}
      noConnect={["SBU1", "SBU2"]}
      connections={{ VBUS_A: "net.VBUS", GND_A: "net.GND" }}
    />

    {/* USB-C ESD protection, SOT-23-5 */}
    <chip
      name="U_ESD"
      footprint="sot23_5"
      manufacturerPartNumber="TPD2EUSB30DBVR"
      pcbX={-10}
      pcbY={-74}
      pinLabels={{ pin1: "DP_IN_ESD", pin2: "GND_ESD", pin3: "DM_IN_ESD", pin4: "DP_OUT_ESD", pin5: "DM_OUT_ESD" }}
      connections={{ GND_ESD: "net.GND" }}
    />

    {/* 1S Li-Po charger / power-path, QFN-24 */}
    <chip
      name="U_CHG"
      footprint="qfn24_thermalpad"
      manufacturerPartNumber="BQ25895RUGR"
      pcbX={18}
      pcbY={-64}
      pinLabels={{
        pin1: "VBUS_IN_CHG", pin2: "GND_CHG", pin3: "BAT_CHG", pin4: "SYS_CHG", pin5: "SCL_CHG", pin6: "SDA_CHG",
        pin7: "INT_CHG", pin8: "LED_CHG", pin9: "TS_CHG", pin10: "SW_CHG", pin11: "BST_CHG", pin12: "GND_CHG_2",
      }}
      externallyConnectedPins={[["GND_CHG", "GND_CHG_2"]]}
      connections={{
        VBUS_IN_CHG: "net.VBUS", GND_CHG: "net.GND", BAT_CHG: "net.BAT_RAW", SYS_CHG: "net.VBAT",
        SCL_CHG: "net.I2C_SCL", SDA_CHG: "net.I2C_SDA", INT_CHG: "net.CHG_INT", TS_CHG: "net.BAT_TS",
        SW_CHG: "net.CHG_SW", BST_CHG: "net.BST_CHG",
      }}
    />

    {/* Battery pack connector (5500 mAh 1S pack, JST-PH style) */}
    <chip
      name="J_BAT"
      pcbX={0}
      pcbY={-68}
      footprint={
        <footprint>
          {Array.from({ length: 2 }, (_, i) => (
            <smtpad key={i} portHints={[`${i + 1}`]} pcbX={`${-1 + i * 2}mm`} pcbY="0mm" width="1.2mm" height="1.4mm" shape="rect" />
          ))}
        </footprint>
      }
      pinLabels={{ pin1: "BAT_P", pin2: "BAT_N" }}
      connections={{ BAT_P: "net.BAT_RAW", BAT_N: "net.GND" }}
    />

    {/* Battery fuel gauge, QFN-16 */}
    <chip
      name="U_FUEL"
      footprint="qfn16"
      manufacturerPartNumber="MAX17048G+"
      pcbX={-6}
      pcbY={-24}
      pinLabels={{ pin1: "VCC_FUEL", pin2: "GND_FUEL", pin3: "SCL_FUEL", pin4: "SDA_FUEL", pin5: "ALRT_FUEL", pin6: "VS_P_FUEL", pin7: "VS_N_FUEL" }}
      connections={{
        VCC_FUEL: "net.VCC_3V3", GND_FUEL: "net.GND", SCL_FUEL: "net.I2C_SCL", SDA_FUEL: "net.I2C_SDA",
        ALRT_FUEL: "net.FUEL_ALRT", VS_P_FUEL: "net.VBAT", VS_N_FUEL: "net.BAT_RAW",
      }}
    />

    {/* 5 V buck for CM4 + speaker amp, SOIC-8 */}
    <chip
      name="U_5V"
      footprint="soic8"
      manufacturerPartNumber="TPS54331DR"
      pcbX={-22}
      pcbY={-64}
      pinLabels={{
        pin1: "VIN_5VREG", pin2: "BOOT_5VREG", pin3: "NC_5VREG", pin4: "GND_5VREG",
        pin5: "FB_5VREG", pin6: "EN_5VREG", pin7: "SW_5VREG", pin8: "GND_5VREG_2",
      }}
      externallyConnectedPins={[["GND_5VREG", "GND_5VREG_2"]]}
      noConnect={["NC_5VREG"]}
      connections={{
        VIN_5VREG: "net.VBAT", EN_5VREG: "net.VBAT", BOOT_5VREG: "net.BOOT_5V",
        FB_5VREG: "net.FB_5V", SW_5VREG: "net.SW_5V", GND_5VREG: "net.GND",
      }}
    />

    {/* 3.3 V LDO for ESP32-P4 + logic — real JLCPCB/LCSC part C6186 */}
    <chip
      name="U_3V3"
      footprint="jlcpcb:C6186"
      manufacturerPartNumber="AMS1117-3.3"
      supplierPartNumbers={{ jlcpcb: ["C6186"], lcsc: ["C6186"] }}
      pcbX={-28}
      pcbY={-72}
      pinLabels={{ pin1: "GND_LDO", pin2: "VOUT_LDO", pin3: "VIN_LDO", pin4: "VOUT_LDO_2" }}
      externallyConnectedPins={[["VOUT_LDO", "VOUT_LDO_2"]]}
      connections={{ VIN_LDO: "net.VSYS_5V", GND_LDO: "net.GND", VOUT_LDO: "net.VCC_3V3" }}
    />

    {/* ================= COMPUTE: CM4 + ESP32-P4 ================= */}
    {/* Raspberry Pi Compute Module 4 (wireless, 4 GB, 32 GB eMMC variant) */}
    <chip
      name="U_CM4"
      manufacturerPartNumber="CM4004032"
      pcbX={0}
      pcbY={52}
      schPinSpacing={0.6}
      footprint={
        <footprint>
          {Array.from({ length: 32 }, (_, i) => (
            <smtpad key={i} portHints={[`${i + 1}`]} pcbX={`${-6.2 + i * 0.4}mm`} pcbY="-19mm" width="0.25mm" height="1.2mm" shape="rect" />
          ))}
          <silkscreenpath route={[{ x: -27.5, y: -20 }, { x: 27.5, y: -20 }, { x: 27.5, y: 20 }, { x: -27.5, y: 20 }, { x: -27.5, y: -20 }]} />
        </footprint>
      }
      pinLabels={{
        pin1: "V5_IN", pin2: "GND", pin3: "V5_IN_2", pin4: "GND_2", pin5: "USB_DP", pin6: "USB_DM",
        pin7: "USB_OTG_ID", pin8: "DSI_CLK_P", pin9: "DSI_CLK_N", pin10: "DSI_D0_P", pin11: "DSI_D0_N",
        pin12: "DSI_D1_P", pin13: "DSI_D1_N", pin14: "DSI_D2_P", pin15: "DSI_D2_N", pin16: "DSI_D3_P",
        pin17: "DSI_D3_N", pin18: "CSI_CLK_P", pin19: "CSI_CLK_N", pin20: "CSI_D0_P", pin21: "CSI_D0_N",
        pin22: "CSI_D1_P", pin23: "CSI_D1_N", pin24: "I2S_BCLK", pin25: "I2S_LRCLK", pin26: "I2S_DIN",
        pin27: "SPI_MOSI", pin28: "SPI_MISO", pin29: "SPI_SCLK", pin30: "SPI_CS_P4",
        pin31: "UART_TXD_CM4", pin32: "UART_RXD_CM4",
      }}
      connections={{
        V5_IN: "net.VSYS_5V", V5_IN_2: "net.VSYS_5V", GND: "net.GND", GND_2: "net.GND",
        USB_OTG_ID: "net.GND", I2S_BCLK: "net.I2S_BCLK", I2S_LRCLK: "net.I2S_LRCLK", I2S_DIN: "net.I2S_DIN",
      }}
    />

    {/* Espressif ESP32-P4, QFN-56 */}
    <chip
      name="U_P4"
      footprint="qfn56_thermalpad4x4mm"
      manufacturerPartNumber="ESP32-P4NRW32"
      pcbX={-14}
      pcbY={14}
      schPinSpacing={0.55}
      pinLabels={{
        pin1: "VCC_3V3", pin2: "GND", pin3: "VCC_3V3_IO", pin4: "GND_2", pin5: "XTAL_IN", pin6: "XTAL_OUT",
        pin7: "SPI_SCLK", pin8: "SPI_MOSI", pin9: "SPI_MISO", pin10: "SPI_CS", pin11: "UART_RXD_CM4", pin12: "UART_TXD_CM4",
        pin13: "I2C_SCL", pin14: "I2C_SDA", pin15: "TP_INT_IN", pin16: "TP_RST", pin17: "IMU_INT_IN", pin18: "CSI_CLK_P",
        pin19: "CSI_CLK_N", pin20: "CSI_D0_P", pin21: "CSI_D0_N", pin22: "CSI_D1_P", pin23: "CSI_D1_N", pin24: "SD_CMD",
        pin25: "SD_CLK", pin26: "SD_D0", pin27: "SD_D1", pin28: "SD_D2", pin29: "SD_D3", pin30: "SD_CD",
        pin31: "FLASH_CLK", pin32: "FLASH_CS", pin33: "FLASH_MOSI", pin34: "FLASH_MISO", pin35: "MDM_TXD", pin36: "MDM_RXD",
        pin37: "FP_SCLK", pin38: "FP_CS", pin39: "FP_MISO", pin40: "FP_MOSI", pin41: "FP_INT", pin42: "PWR_KEY_IN",
        pin43: "VOL_KEY_IN", pin44: "CAMR_RST", pin45: "CAMR_PDN", pin46: "CAMR_MCLK", pin47: "CAMF_RST", pin48: "CAMF_PDN",
        pin49: "CAMF_MCLK", pin50: "CHG_INT_IN", pin51: "FUEL_ALRT_IN", pin52: "MDM_STATUS_IN", pin53: "DISP_TE_IN",
        pin54: "MIC_BCLK", pin55: "MIC_LRCLK", pin56: "MIC_DIN",
      }}
      connections={{
        VCC_3V3: "net.VCC_3V3", VCC_3V3_IO: "net.VCC_3V3", GND: "net.GND", GND_2: "net.GND",
        XTAL_IN: "net.XTAL_IN", XTAL_OUT: "net.XTAL_OUT", I2C_SCL: "net.I2C_SCL", I2C_SDA: "net.I2C_SDA",
        TP_INT_IN: "net.TP_INT", TP_RST: "net.TP_RST", IMU_INT_IN: "net.IMU_INT",
        MDM_TXD: "net.MDM_RX", MDM_RXD: "net.MDM_TX", PWR_KEY_IN: "net.PWR_KEY", VOL_KEY_IN: "net.VOL_KEY",
        CAMR_RST: "net.CAMR_RST", CAMR_PDN: "net.CAMR_PDN", CAMR_MCLK: "net.CAMR_MCLK",
        CAMF_RST: "net.CAMF_RST", CAMF_PDN: "net.CAMF_PDN", CAMF_MCLK: "net.CAMF_MCLK",
        CHG_INT_IN: "net.CHG_INT", FUEL_ALRT_IN: "net.FUEL_ALRT", MDM_STATUS_IN: "net.MDM_STATUS",
        DISP_TE_IN: "net.TE_DISP", MIC_BCLK: "net.MIC_BCLK", MIC_LRCLK: "net.MIC_LRCLK", MIC_DIN: "net.MIC_DIN",
      }}
    />

    {/* 40 MHz crystal for ESP32-P4 */}
    <chip
      name="Y1"
      manufacturerPartNumber="FA-238-40M"
      pcbX={-26}
      pcbY={14}
      footprint={
        <footprint>
          {Array.from({ length: 2 }, (_, i) => (
            <smtpad key={i} portHints={[`${i + 1}`]} pcbX={`${-1.25 + i * 2.5}mm`} pcbY="0mm" width="1.2mm" height="1mm" shape="rect" />
          ))}
        </footprint>
      }
      pinLabels={{ pin1: "XTAL_A", pin2: "XTAL_B" }}
      connections={{ XTAL_A: "net.XTAL_IN", XTAL_B: "net.XTAL_OUT" }}
    />

    {/* SPI NOR flash for ESP32-P4, SOIC-8 */}
    <chip
      name="U_FLASH"
      footprint="soic8"
      manufacturerPartNumber="W25Q128JVSSIQ"
      pcbX={-14}
      pcbY={-2}
      pinLabels={{
        pin1: "CS_FLASH", pin2: "MISO_FLASH", pin3: "WP_FLASH", pin4: "GND_FLASH",
        pin5: "MOSI_FLASH", pin6: "CLK_FLASH", pin7: "HOLD_FLASH", pin8: "VCC_FLASH",
      }}
      connections={{ VCC_FLASH: "net.VCC_3V3", GND_FLASH: "net.GND", WP_FLASH: "net.VCC_3V3", HOLD_FLASH: "net.VCC_3V3" }}
    />

    {/* Capacitive touch controller, QFN-48 */}
    <chip
      name="U_TOUCH"
      footprint="qfn48_thermalpad"
      manufacturerPartNumber="GT911"
      pcbX={14}
      pcbY={26}
      pinLabels={{
        pin1: "VCC_TP", pin2: "GND_TP", pin3: "SCL_TP", pin4: "SDA_TP", pin5: "INT_TP", pin6: "RST_TP",
        pin7: "TP_S1_T", pin8: "TP_S2_T", pin9: "TP_S3_T", pin10: "TP_S4_T",
      }}
      connections={{
        VCC_TP: "net.VCC_3V3", GND_TP: "net.GND", SCL_TP: "net.I2C_SCL", SDA_TP: "net.I2C_SDA",
        INT_TP: "net.TP_INT", RST_TP: "net.TP_RST",
      }}
    />

    {/* 6-axis IMU, QFN-24 */}
    <chip
      name="U_IMU"
      footprint="qfn24"
      manufacturerPartNumber="ICM-42688-P"
      pcbX={-20}
      pcbY={-22}
      pinLabels={{ pin1: "VCC_IMU", pin2: "GND_IMU", pin3: "SCL_IMU", pin4: "SDA_IMU", pin5: "INT_IMU", pin6: "AD0_IMU" }}
      connections={{
        VCC_IMU: "net.VCC_3V3", GND_IMU: "net.GND", SCL_IMU: "net.I2C_SCL", SDA_IMU: "net.I2C_SDA",
        INT_IMU: "net.IMU_INT", AD0_IMU: "net.GND",
      }}
    />

    {/* I2S MEMS microphone */}
    <chip
      name="U_MIC"
      footprint="qfn24"
      manufacturerPartNumber="INMP441"
      pcbX={24}
      pcbY={-36}
      pinLabels={{ pin1: "VCC_MIC_C", pin2: "GND_MIC_C", pin3: "SCK_MIC_C", pin4: "WS_MIC_C", pin5: "SD_MIC_C", pin6: "LRSEL_MIC_C" }}
      connections={{
        VCC_MIC_C: "net.VCC_3V3", GND_MIC_C: "net.GND", SCK_MIC_C: "net.MIC_BCLK",
        WS_MIC_C: "net.MIC_LRCLK", SD_MIC_C: "net.MIC_DIN", LRSEL_MIC_C: "net.GND",
      }}
    />

    {/* ================= CELLULAR MODEM ================= */}
    <chip
      name="U_MODEM"
      footprint="qfn48_thermalpad"
      manufacturerPartNumber="EC200U-EU"
      pcbX={20}
      pcbY={14}
      pinLabels={{
        pin1: "VBAT1_MDM", pin2: "GND1_MDM", pin3: "VBAT2_MDM", pin4: "GND2_MDM", pin5: "TX_MDM", pin6: "RX_MDM",
        pin7: "SIM_VDD_MDM", pin8: "SIM_DATA_MDM", pin9: "SIM_CLK_MDM", pin10: "SIM_RST_MDM",
        pin11: "NETSTAT_MDM", pin12: "ANT_MDM", pin13: "VDD_EXT_MDM", pin14: "GND3_MDM",
      }}
      externallyConnectedPins={[["VBAT1_MDM", "VBAT2_MDM"], ["GND1_MDM", "GND2_MDM", "GND3_MDM"]]}
      connections={{
        VBAT1_MDM: "net.VBAT", GND1_MDM: "net.GND", TX_MDM: "net.MDM_TX", RX_MDM: "net.MDM_RX",
        SIM_VDD_MDM: "net.SIM_VDD", SIM_DATA_MDM: "net.SIM_DATA", SIM_CLK_MDM: "net.SIM_CLK",
        SIM_RST_MDM: "net.SIM_RST", NETSTAT_MDM: "net.MDM_STATUS", ANT_MDM: "net.ANT_MAIN", VDD_EXT_MDM: "net.SIM_VDD",
      }}
    />

    {/* micro-SIM socket */}
    <chip
      name="J_SIM"
      pcbX={31}
      pcbY={2}
      footprint={
        <footprint>
          {Array.from({ length: 6 }, (_, i) => (
            <smtpad key={i} portHints={[`${i + 1}`]} pcbX={`${-3.175 + i * 1.27}mm`} pcbY="0mm" width="0.6mm" height="2mm" shape="rect" />
          ))}
          <silkscreenpath route={[{ x: -4, y: -1.5 }, { x: 4, y: -1.5 }, { x: 4, y: 1.5 }, { x: -4, y: 1.5 }, { x: -4, y: -1.5 }]} />
        </footprint>
      }
      pinLabels={{ pin1: "SIM_VDD_S", pin2: "SIM_RST_S", pin3: "SIM_CLK_S", pin4: "GND_SIM_S", pin5: "SIM_DATA_S", pin6: "GND_SIM_S2" }}
      externallyConnectedPins={[["GND_SIM_S", "GND_SIM_S2"]]}
      connections={{ SIM_VDD_S: "net.SIM_VDD", SIM_RST_S: "net.SIM_RST", SIM_CLK_S: "net.SIM_CLK", SIM_DATA_S: "net.SIM_DATA", GND_SIM_S: "net.GND" }}
    />

    {/* Main antenna feed (IPEX-style SMT pads) */}
    <chip
      name="J_ANT"
      pcbX={32}
      pcbY={62}
      footprint={
        <footprint>
          {Array.from({ length: 2 }, (_, i) => (
            <smtpad key={i} portHints={[`${i + 1}`]} pcbX={`${-0.635 + i * 1.27}mm`} pcbY="0mm" width="0.7mm" height="1.2mm" shape="rect" />
          ))}
        </footprint>
      }
      pinLabels={{ pin1: "ANT_FEED", pin2: "GND_ANT" }}
      connections={{ ANT_FEED: "net.ANT_MAIN", GND_ANT: "net.GND" }}
    />

    {/* ================= DISPLAY / CAMERAS / CONNECTORS ================= */}
    {/* 6.67" AMOLED FPC: MIPI DSI (4 lanes) + touch lines, 30 contacts */}
    <chip
      name="J_DISP"
      pcbX={-16}
      pcbY={28}
      schPinSpacing={0.5}
      footprint={
        <footprint>
          {Array.from({ length: 30 }, (_, i) => (
            <smtpad key={i} portHints={[`${i + 1}`]} pcbX={`${-7.25 + i * 0.5}mm`} pcbY="0mm" width="0.25mm" height="0.8mm" shape="rect" />
          ))}
          <silkscreenpath route={[{ x: -8, y: -1 }, { x: 8, y: -1 }, { x: 8, y: 1 }, { x: -8, y: 1 }, { x: -8, y: -1 }]} />
        </footprint>
      }
      pinLabels={{
        pin1: "VCC_DISP", pin2: "GND_DISP", pin3: "DSI_CLK_P", pin4: "DSI_CLK_N", pin5: "DSI_D0_P", pin6: "DSI_D0_N",
        pin7: "DSI_D1_P", pin8: "DSI_D1_N", pin9: "DSI_D2_P", pin10: "DSI_D2_N", pin11: "DSI_D3_P", pin12: "DSI_D3_N",
        pin13: "DISP_RST", pin14: "DISP_TE", pin15: "TP_SCL", pin16: "TP_SDA", pin17: "TP_INT_D", pin18: "TP_RST_D",
        pin19: "TP_S1", pin20: "TP_S2", pin21: "TP_S3", pin22: "TP_S4", pin23: "VCC_DISP_2", pin24: "GND_DISP_2",
      }}
      externallyConnectedPins={[["VCC_DISP", "VCC_DISP_2"], ["GND_DISP", "GND_DISP_2"]]}
      connections={{
        VCC_DISP: "net.VCC_3V3", GND_DISP: "net.GND", DISP_RST: "net.TP_RST", DISP_TE: "net.TE_DISP",
        TP_SCL: "net.I2C_SCL", TP_SDA: "net.I2C_SDA", TP_INT_D: "net.TP_INT", TP_RST_D: "net.TP_RST",
      }}
    />

    {/* Rear 50 MP camera FPC: MIPI CSI-2 (2 lanes) to CM4, 24 contacts */}
    <chip
      name="J_CAM_R"
      pcbX={-20}
      pcbY={76}
      schPinSpacing={0.5}
      footprint={
        <footprint>
          {Array.from({ length: 24 }, (_, i) => (
            <smtpad key={i} portHints={[`${i + 1}`]} pcbX={`${-5.75 + i * 0.5}mm`} pcbY="0mm" width="0.25mm" height="0.8mm" shape="rect" />
          ))}
          <silkscreenpath route={[{ x: -6.5, y: -1 }, { x: 6.5, y: -1 }, { x: 6.5, y: 1 }, { x: -6.5, y: 1 }, { x: -6.5, y: -1 }]} />
        </footprint>
      }
      pinLabels={{
        pin1: "VCC_CAMR", pin2: "GND_CAMR", pin3: "CAMR_CLK_P", pin4: "CAMR_CLK_N", pin5: "CAMR_D0_P", pin6: "CAMR_D0_N",
        pin7: "CAMR_D1_P", pin8: "CAMR_D1_N", pin9: "CAMR_SCL", pin10: "CAMR_SDA", pin11: "CAMR_RST_C",
        pin12: "CAMR_PDN_C", pin13: "CAMR_MCLK_C",
      }}
      connections={{
        VCC_CAMR: "net.VCC_3V3", GND_CAMR: "net.GND", CAMR_SCL: "net.I2C_SCL", CAMR_SDA: "net.I2C_SDA",
        CAMR_RST_C: "net.CAMR_RST", CAMR_PDN_C: "net.CAMR_PDN", CAMR_MCLK_C: "net.CAMR_MCLK",
      }}
    />

    {/* Front 16 MP camera FPC: MIPI CSI-2 (2 lanes) to ESP32-P4, 15 contacts */}
    <chip
      name="J_CAM_F"
      pcbX={16}
      pcbY={76}
      schPinSpacing={0.5}
      footprint={
        <footprint>
          {Array.from({ length: 15 }, (_, i) => (
            <smtpad key={i} portHints={[`${i + 1}`]} pcbX={`${-3.5 + i * 0.5}mm`} pcbY="0mm" width="0.25mm" height="0.8mm" shape="rect" />
          ))}
          <silkscreenpath route={[{ x: -4.25, y: -1 }, { x: 4.25, y: -1 }, { x: 4.25, y: 1 }, { x: -4.25, y: 1 }, { x: -4.25, y: -1 }]} />
        </footprint>
      }
      pinLabels={{
        pin1: "VCC_CAMF", pin2: "GND_CAMF", pin3: "CAMF_CLK_P", pin4: "CAMF_CLK_N", pin5: "CAMF_D0_P", pin6: "CAMF_D0_N",
        pin7: "CAMF_D1_P", pin8: "CAMF_D1_N", pin9: "CAMF_SCL", pin10: "CAMF_SDA", pin11: "CAMF_RST_C",
        pin12: "CAMF_PDN_C", pin13: "CAMF_MCLK_C", pin14: "GND_CAMF_2", pin15: "VCC_CAMF_2",
      }}
      externallyConnectedPins={[["VCC_CAMF", "VCC_CAMF_2"], ["GND_CAMF", "GND_CAMF_2"]]}
      connections={{
        VCC_CAMF: "net.VCC_3V3", GND_CAMF: "net.GND", CAMF_SCL: "net.I2C_SCL", CAMF_SDA: "net.I2C_SDA",
        CAMF_RST_C: "net.CAMF_RST", CAMF_PDN_C: "net.CAMF_PDN", CAMF_MCLK_C: "net.CAMF_MCLK",
      }}
    />

    {/* microSD socket (ESP32-P4 SDMMC, 4-bit), 8 contacts + card-detect */}
    <chip
      name="J_SD"
      pcbX={-30}
      pcbY={-14}
      footprint={
        <footprint>
          {Array.from({ length: 9 }, (_, i) => (
            <smtpad key={i} portHints={[`${i + 1}`]} pcbX={`${-5.08 + i * 1.27}mm`} pcbY="0mm" width="0.6mm" height="2mm" shape="rect" />
          ))}
          <silkscreenpath route={[{ x: -5.75, y: -1.5 }, { x: 5.75, y: -1.5 }, { x: 5.75, y: 1.5 }, { x: -5.75, y: 1.5 }, { x: -5.75, y: -1.5 }]} />
        </footprint>
      }
      pinLabels={{
        pin1: "SD_D3_S", pin2: "SD_CMD_S", pin3: "GND_SD", pin4: "VCC_SD", pin5: "SD_CLK_S",
        pin6: "GND_SD_2", pin7: "SD_D0_S", pin8: "SD_D1_S", pin9: "SD_CD_S",
      }}
      externallyConnectedPins={[["GND_SD", "GND_SD_2"]]}
      connections={{ VCC_SD: "net.VCC_3V3", GND_SD: "net.GND" }}
    />

    {/* Side fingerprint-sensor FPC (SPI to ESP32-P4) */}
    <chip
      name="J_FP"
      pcbX={-28}
      pcbY={-52}
      footprint={
        <footprint>
          {Array.from({ length: 7 }, (_, i) => (
            <smtpad key={i} portHints={[`${i + 1}`]} pcbX={`${-1.5 + i * 0.5}mm`} pcbY="0mm" width="0.25mm" height="0.8mm" shape="rect" />
          ))}
          <silkscreenpath route={[{ x: -2.25, y: -1 }, { x: 2.25, y: -1 }, { x: 2.25, y: 1 }, { x: -2.25, y: 1 }, { x: -2.25, y: -1 }]} />
        </footprint>
      }
      pinLabels={{ pin1: "VCC_FP_C", pin2: "GND_FP_C", pin3: "SCLK_FP_C", pin4: "MOSI_FP_C", pin5: "MISO_FP_C", pin6: "CS_FP_C", pin7: "INT_FP_C" }}
      connections={{ VCC_FP_C: "net.VCC_3V3", GND_FP_C: "net.GND" }}
    />

    {/* Speaker amp (I2S from CM4) + speaker connector */}
    <chip
      name="U_SPKAMP"
      footprint="qfn32_thermalpad"
      manufacturerPartNumber="MAX98357AETE+"
      pcbX={20}
      pcbY={-24}
      pinLabels={{
        pin1: "PVDD_AMP", pin2: "GND_AMP", pin3: "BCLK_AMP", pin4: "LRCLK_AMP", pin5: "DIN_AMP",
        pin6: "GAIN_AMP", pin7: "SHDN_AMP", pin8: "OUTP_AMP", pin9: "OUTN_AMP",
      }}
      connections={{
        PVDD_AMP: "net.VSYS_5V", GND_AMP: "net.GND", BCLK_AMP: "net.I2S_BCLK", LRCLK_AMP: "net.I2S_LRCLK",
        DIN_AMP: "net.I2S_DIN", GAIN_AMP: "net.GND", SHDN_AMP: "net.VCC_3V3",
      }}
    />
    <chip
      name="J_SPK"
      pcbX={28}
      pcbY={-48}
      footprint={
        <footprint>
          {Array.from({ length: 2 }, (_, i) => (
            <smtpad key={i} portHints={[`${i + 1}`]} pcbX={`${-1 + i * 2}mm`} pcbY="0mm" width="1mm" height="1.2mm" shape="rect" />
          ))}
        </footprint>
      }
      pinLabels={{ pin1: "SPK_P", pin2: "SPK_N" }}
    />

    {/* Side keys */}
    <chip
      name="SW_PWR"
      footprint="pinrow4"
      pcbX={-34}
      pcbY={22}
      pcbRotation={90}
      pinLabels={{ pin1: "PWR_KEY_SW", pin2: "GND_SW_PWR", pin3: "GND_SW_PWR_2", pin4: "PWR_KEY_SW_2" }}
      externallyConnectedPins={[["PWR_KEY_SW", "PWR_KEY_SW_2"], ["GND_SW_PWR", "GND_SW_PWR_2"]]}
      connections={{ PWR_KEY_SW: "net.PWR_KEY", GND_SW_PWR: "net.GND" }}
    />
    <chip
      name="SW_VOL"
      footprint="pinrow4"
      pcbX={-34}
      pcbY={10}
      pcbRotation={90}
      pinLabels={{ pin1: "VOL_KEY_SW", pin2: "GND_SW_VOL", pin3: "GND_SW_VOL_2", pin4: "VOL_KEY_SW_2" }}
      externallyConnectedPins={[["VOL_KEY_SW", "VOL_KEY_SW_2"], ["GND_SW_VOL", "GND_SW_VOL_2"]]}
      connections={{ VOL_KEY_SW: "net.VOL_KEY", GND_SW_VOL: "net.GND" }}
    />

    {/* ================= PASSIVES ================= */}
    <resistor name="R_CC1" resistance="5.1k" footprint="0603" pcbX={-6} pcbY={-72} />
    <resistor name="R_CC2" resistance="5.1k" footprint="0603" pcbX={6} pcbY={-72} />
    <resistor name="R_I2C_SCL" resistance="4.7k" footprint="0603" pcbX={-2} pcbY={20} />
    <resistor name="R_I2C_SDA" resistance="4.7k" footprint="0603" pcbX={2} pcbY={20} />
    <resistor name="R_PWR_PU" resistance="10k" footprint="0603" pcbX={-28} pcbY={28} supplierPartNumbers={{ jlcpcb: ["C21190"], lcsc: ["C21190"] }} />
    <resistor name="R_VOL_PU" resistance="10k" footprint="0603" pcbX={-28} pcbY={-2} supplierPartNumbers={{ jlcpcb: ["C21190"], lcsc: ["C21190"] }} />
    <resistor name="R_FB_5V_TOP" resistance="43k" footprint="0603" pcbX={-10} pcbY={-56} />
    <resistor name="R_FB_5V_BOT" resistance="8.2k" footprint="0603" pcbX={-10} pcbY={-60} />
    {/* Battery-pack NTC leg (fit pack thermistor in harness on production) */}
    <resistor name="R_TS" resistance="10k" footprint="0603" pcbX={28} pcbY={-68} supplierPartNumbers={{ jlcpcb: ["C21190"], lcsc: ["C21190"] }} />
    <resistor name="R_BAT_SENSE" resistance={0.01} footprint="1206" pcbX={10} pcbY={-52} />

    <capacitor name="C_VBUS_1" capacitance="10uF" footprint="jlcpcb:C15850" pcbX={12} pcbY={-74} supplierPartNumbers={{ jlcpcb: ["C15850"], lcsc: ["C15850"] }} />
    <capacitor name="C_VBAT_1" capacitance="22uF" footprint="0805" pcbX={28} pcbY={-8} />
    <capacitor name="C_5V_OUT" capacitance="10uF" footprint="jlcpcb:C15850" pcbX={-6} pcbY={-64} supplierPartNumbers={{ jlcpcb: ["C15850"], lcsc: ["C15850"] }} />
    <capacitor name="C_3V3_OUT" capacitance="10uF" footprint="jlcpcb:C15850" pcbX={-18} pcbY={-74} supplierPartNumbers={{ jlcpcb: ["C15850"], lcsc: ["C15850"] }} />
    <capacitor name="C_CM4_BULK" capacitance="22uF" footprint="0805" pcbX={26} pcbY={28} />
    <capacitor name="C_P4_DEC" capacitance="100nF" footprint="jlcpcb:C14663" pcbX={-4} pcbY={10} supplierPartNumbers={{ jlcpcb: ["C14663"], lcsc: ["C14663"] }} />
    <capacitor name="C_FLASH_DEC" capacitance="100nF" footprint="jlcpcb:C14663" pcbX={-6} pcbY={-4} supplierPartNumbers={{ jlcpcb: ["C14663"], lcsc: ["C14663"] }} />
    <capacitor name="C_XTAL1" capacitance="18pF" footprint="0603" pcbX={-26} pcbY={20} />
    <capacitor name="C_XTAL2" capacitance="18pF" footprint="0603" pcbX={-26} pcbY={8} />
    <capacitor name="C_BOOT_5V" capacitance="100nF" footprint="jlcpcb:C14663" pcbX={-18} pcbY={-56} supplierPartNumbers={{ jlcpcb: ["C14663"], lcsc: ["C14663"] }} />
    <capacitor name="C_BST_CHG" capacitance="100nF" footprint="jlcpcb:C14663" pcbX={26} pcbY={-58} supplierPartNumbers={{ jlcpcb: ["C14663"], lcsc: ["C14663"] }} />

    <inductor name="L_5V" inductance="4.7uH" footprint="0805" pcbX={-14} pcbY={-60} />
    <inductor name="L_CHG" inductance="2.2uH" footprint="0805" pcbX={10} pcbY={-62} />

    <led name="D_CHG" color="green" footprint="0603" pcbX={28} pcbY={-74} />

    {/* ================= TRACES: USB-C ================= */}
    <trace from=".J_USB > .DP_A" to=".U_ESD > .DP_IN_ESD" name="USB_DP_SRC" />
    <trace from=".J_USB > .DM_A" to=".U_ESD > .DM_IN_ESD" name="USB_DM_SRC" />
    <trace from=".U_ESD > .DP_OUT_ESD" to=".U_CM4 > .USB_DP" name="USB_DP" />
    <trace from=".U_ESD > .DM_OUT_ESD" to=".U_CM4 > .USB_DM" name="USB_DM" />
    <differentialpair name="USB2_DIFF" positiveConnection="USB_DP" negativeConnection="USB_DM" maxLengthSkew={0.1} />
    <trace from=".J_USB > .CC1" to=".R_CC1 > .pin1" name="USB_CC1" />
    <trace from=".J_USB > .CC2" to=".R_CC2 > .pin1" name="USB_CC2" />

    {/* ================= TRACES: CM4 -> DISPLAY (MIPI DSI) ================= */}
    <trace from=".U_CM4 > .DSI_CLK_P" to=".J_DISP > .DSI_CLK_P" name="DSI_CLK_P" />
    <trace from=".U_CM4 > .DSI_CLK_N" to=".J_DISP > .DSI_CLK_N" name="DSI_CLK_N" />
    <trace from=".U_CM4 > .DSI_D0_P" to=".J_DISP > .DSI_D0_P" name="DSI_D0_P" />
    <trace from=".U_CM4 > .DSI_D0_N" to=".J_DISP > .DSI_D0_N" name="DSI_D0_N" />
    <trace from=".U_CM4 > .DSI_D1_P" to=".J_DISP > .DSI_D1_P" name="DSI_D1_P" />
    <trace from=".U_CM4 > .DSI_D1_N" to=".J_DISP > .DSI_D1_N" name="DSI_D1_N" />
    <trace from=".U_CM4 > .DSI_D2_P" to=".J_DISP > .DSI_D2_P" name="DSI_D2_P" />
    <trace from=".U_CM4 > .DSI_D2_N" to=".J_DISP > .DSI_D2_N" name="DSI_D2_N" />
    <trace from=".U_CM4 > .DSI_D3_P" to=".J_DISP > .DSI_D3_P" name="DSI_D3_P" />
    <trace from=".U_CM4 > .DSI_D3_N" to=".J_DISP > .DSI_D3_N" name="DSI_D3_N" />
    <differentialpair name="DSI_CLK_DIFF" positiveConnection="DSI_CLK_P" negativeConnection="DSI_CLK_N" maxLengthSkew={0.1} />

    {/* Touch sense electrodes: GT911 -> display FPC */}
    <trace from=".U_TOUCH > .TP_S1_T" to=".J_DISP > .TP_S1" name="TP_SENSE1" />
    <trace from=".U_TOUCH > .TP_S2_T" to=".J_DISP > .TP_S2" name="TP_SENSE2" />
    <trace from=".U_TOUCH > .TP_S3_T" to=".J_DISP > .TP_S3" name="TP_SENSE3" />
    <trace from=".U_TOUCH > .TP_S4_T" to=".J_DISP > .TP_S4" name="TP_SENSE4" />

    {/* ================= TRACES: CAMERAS (MIPI CSI-2) ================= */}
    <trace from=".U_CM4 > .CSI_CLK_P" to=".J_CAM_R > .CAMR_CLK_P" name="CSI_R_CLK_P" />
    <trace from=".U_CM4 > .CSI_CLK_N" to=".J_CAM_R > .CAMR_CLK_N" name="CSI_R_CLK_N" />
    <trace from=".U_CM4 > .CSI_D0_P" to=".J_CAM_R > .CAMR_D0_P" name="CSI_R_D0_P" />
    <trace from=".U_CM4 > .CSI_D0_N" to=".J_CAM_R > .CAMR_D0_N" name="CSI_R_D0_N" />
    <trace from=".U_CM4 > .CSI_D1_P" to=".J_CAM_R > .CAMR_D1_P" name="CSI_R_D1_P" />
    <trace from=".U_CM4 > .CSI_D1_N" to=".J_CAM_R > .CAMR_D1_N" name="CSI_R_D1_N" />

    <trace from=".U_P4 > .CSI_CLK_P" to=".J_CAM_F > .CAMF_CLK_P" name="CSI_F_CLK_P" />
    <trace from=".U_P4 > .CSI_CLK_N" to=".J_CAM_F > .CAMF_CLK_N" name="CSI_F_CLK_N" />
    <trace from=".U_P4 > .CSI_D0_P" to=".J_CAM_F > .CAMF_D0_P" name="CSI_F_D0_P" />
    <trace from=".U_P4 > .CSI_D0_N" to=".J_CAM_F > .CAMF_D0_N" name="CSI_F_D0_N" />
    <trace from=".U_P4 > .CSI_D1_P" to=".J_CAM_F > .CAMF_D1_P" name="CSI_F_D1_P" />
    <trace from=".U_P4 > .CSI_D1_N" to=".J_CAM_F > .CAMF_D1_N" name="CSI_F_D1_N" />

    {/* ================= TRACES: CM4 <-> ESP32-P4 LINK ================= */}
    <trace from=".U_CM4 > .SPI_MOSI" to=".U_P4 > .SPI_MOSI" name="CM4_P4_MOSI" />
    <trace from=".U_CM4 > .SPI_MISO" to=".U_P4 > .SPI_MISO" name="CM4_P4_MISO" />
    <trace from=".U_CM4 > .SPI_SCLK" to=".U_P4 > .SPI_SCLK" name="CM4_P4_SCLK" />
    <trace from=".U_CM4 > .SPI_CS_P4" to=".U_P4 > .SPI_CS" name="CM4_P4_CS" />
    <trace from=".U_CM4 > .UART_TXD_CM4" to=".U_P4 > .UART_RXD_CM4" name="CM4_P4_TX" />
    <trace from=".U_CM4 > .UART_RXD_CM4" to=".U_P4 > .UART_TXD_CM4" name="CM4_P4_RX" />

    {/* ================= TRACES: ESP32-P4 PERIPHERALS ================= */}
    <trace from=".U_P4 > .SD_CMD" to=".J_SD > .SD_CMD_S" name="SD_CMD" />
    <trace from=".U_P4 > .SD_CLK" to=".J_SD > .SD_CLK_S" name="SD_CLK" />
    <trace from=".U_P4 > .SD_D0" to=".J_SD > .SD_D0_S" name="SD_D0" />
    <trace from=".U_P4 > .SD_D1" to=".J_SD > .SD_D1_S" name="SD_D1" />
    <trace from=".U_P4 > .SD_D2" to=".J_SD > .SD_D2_S" name="SD_D2" />
    <trace from=".U_P4 > .SD_D3" to=".J_SD > .SD_D3_S" name="SD_D3" />
    <trace from=".U_P4 > .SD_CD" to=".J_SD > .SD_CD_S" name="SD_CD" />

    <trace from=".U_P4 > .FLASH_CLK" to=".U_FLASH > .CLK_FLASH" name="FLASH_CLK" />
    <trace from=".U_P4 > .FLASH_CS" to=".U_FLASH > .CS_FLASH" name="FLASH_CS" />
    <trace from=".U_P4 > .FLASH_MOSI" to=".U_FLASH > .MOSI_FLASH" name="FLASH_MOSI" />
    <trace from=".U_P4 > .FLASH_MISO" to=".U_FLASH > .MISO_FLASH" name="FLASH_MISO" />

    <trace from=".U_P4 > .FP_SCLK" to=".J_FP > .SCLK_FP_C" name="FP_SCLK" />
    <trace from=".U_P4 > .FP_CS" to=".J_FP > .CS_FP_C" name="FP_CS" />
    <trace from=".U_P4 > .FP_MOSI" to=".J_FP > .MOSI_FP_C" name="FP_MOSI" />
    <trace from=".U_P4 > .FP_MISO" to=".J_FP > .MISO_FP_C" name="FP_MISO" />
    <trace from=".U_P4 > .FP_INT" to=".J_FP > .INT_FP_C" name="FP_INT" />

    <trace from=".U_SPKAMP > .OUTP_AMP" to=".J_SPK > .SPK_P" name="SPK_P" />
    <trace from=".U_SPKAMP > .OUTN_AMP" to=".J_SPK > .SPK_N" name="SPK_N" />

    {/* ================= TRACES: PASSIVES / POWER STAGE ================= */}
    <trace from=".R_CC1 > .pin2" to="net.GND" />
    <trace from=".R_CC2 > .pin2" to="net.GND" />
    <trace from=".R_I2C_SCL > .pin1" to="net.VCC_3V3" />
    <trace from=".R_I2C_SCL > .pin2" to="net.I2C_SCL" />
    <trace from=".R_I2C_SDA > .pin1" to="net.VCC_3V3" />
    <trace from=".R_I2C_SDA > .pin2" to="net.I2C_SDA" />
    <trace from=".R_PWR_PU > .pin1" to="net.VCC_3V3" />
    <trace from=".R_PWR_PU > .pin2" to="net.PWR_KEY" />
    <trace from=".R_VOL_PU > .pin1" to="net.VCC_3V3" />
    <trace from=".R_VOL_PU > .pin2" to="net.VOL_KEY" />
    <trace from=".R_FB_5V_TOP > .pin1" to="net.VSYS_5V" />
    <trace from=".R_FB_5V_TOP > .pin2" to="net.FB_5V" />
    <trace from=".R_FB_5V_BOT > .pin1" to="net.FB_5V" />
    <trace from=".R_FB_5V_BOT > .pin2" to="net.GND" />
    <trace from=".R_TS > .pin1" to="net.BAT_TS" />
    <trace from=".R_TS > .pin2" to="net.GND" />
    <trace from=".R_BAT_SENSE > .pin1" to="net.BAT_RAW" />
    <trace from=".R_BAT_SENSE > .pin2" to="net.VBAT" />

    <trace from=".D_CHG > .pin1" to="net.VCC_3V3" />
    <trace from=".D_CHG > .pin2" to=".U_CHG > .LED_CHG" name="CHG_LED" />

    <trace from=".C_VBUS_1 > .pin1" to="net.VBUS" />
    <trace from=".C_VBUS_1 > .pin2" to="net.GND" />
    <trace from=".C_VBAT_1 > .pin1" to="net.VBAT" />
    <trace from=".C_VBAT_1 > .pin2" to="net.GND" />
    <trace from=".C_5V_OUT > .pin1" to="net.VSYS_5V" />
    <trace from=".C_5V_OUT > .pin2" to="net.GND" />
    <trace from=".C_3V3_OUT > .pin1" to="net.VCC_3V3" />
    <trace from=".C_3V3_OUT > .pin2" to="net.GND" />
    <trace from=".C_CM4_BULK > .pin1" to="net.VSYS_5V" />
    <trace from=".C_CM4_BULK > .pin2" to="net.GND" />
    <trace from=".C_P4_DEC > .pin1" to="net.VCC_3V3" />
    <trace from=".C_P4_DEC > .pin2" to="net.GND" />
    <trace from=".C_FLASH_DEC > .pin1" to="net.VCC_3V3" />
    <trace from=".C_FLASH_DEC > .pin2" to="net.GND" />
    <trace from=".C_XTAL1 > .pin1" to="net.XTAL_IN" />
    <trace from=".C_XTAL1 > .pin2" to="net.GND" />
    <trace from=".C_XTAL2 > .pin1" to="net.XTAL_OUT" />
    <trace from=".C_XTAL2 > .pin2" to="net.GND" />
    <trace from=".C_BOOT_5V > .pin1" to="net.BOOT_5V" />
    <trace from=".C_BOOT_5V > .pin2" to="net.SW_5V" />
    <trace from=".C_BST_CHG > .pin1" to="net.BST_CHG" />
    <trace from=".C_BST_CHG > .pin2" to="net.CHG_SW" />

    <trace from=".L_5V > .pin1" to="net.SW_5V" />
    <trace from=".L_5V > .pin2" to="net.VSYS_5V" />
    <trace from=".L_CHG > .pin1" to="net.CHG_SW" />
    <trace from=".L_CHG > .pin2" to="net.BAT_RAW" />

    <silkscreentext text="NORD-CE4L ESP32-P4 + CM4" pcbX={0} pcbY={-16} fontSize={1.5} />
  </board>
)