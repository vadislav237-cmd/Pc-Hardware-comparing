// Demo dataset for the first PC Compare version.
// Values are illustrative and should be verified before purchase.
window.HARDWARE = [
 {id:"gpu-rtx4090",type:"GPU",name:"GeForce RTX 4090",maker:"NVIDIA",price:null,performance:100,architecture:"Ada Lovelace",vram:"24 GB GDDR6X",memoryBus:"384-bit",tdp:"450 W",release:"2022",fps:{1080:220,1440:190,2160:125}},
 {id:"gpu-rtx4080s",type:"GPU",name:"GeForce RTX 4080 SUPER",maker:"NVIDIA",price:null,performance:82,architecture:"Ada Lovelace",vram:"16 GB GDDR6X",memoryBus:"256-bit",tdp:"320 W",release:"2024",fps:{1080:190,1440:160,2160:100}},
 {id:"gpu-rx7900xtx",type:"GPU",name:"Radeon RX 7900 XTX",maker:"AMD",price:null,performance:80,architecture:"RDNA 3",vram:"24 GB GDDR6",memoryBus:"384-bit",tdp:"355 W",release:"2022",fps:{1080:185,1440:155,2160:95}},
 {id:"gpu-rtx4070s",type:"GPU",name:"GeForce RTX 4070 SUPER",maker:"NVIDIA",price:null,performance:63,architecture:"Ada Lovelace",vram:"12 GB GDDR6X",memoryBus:"192-bit",tdp:"220 W",release:"2024",fps:{1080:155,1440:125,2160:70}},
 {id:"gpu-rx7800xt",type:"GPU",name:"Radeon RX 7800 XT",maker:"AMD",price:null,performance:57,architecture:"RDNA 3",vram:"16 GB GDDR6",memoryBus:"256-bit",tdp:"263 W",release:"2023",fps:{1080:140,1440:112,2160:61}},
 {id:"gpu-rx580",type:"GPU",name:"Radeon RX 580 8GB",maker:"AMD",price:null,priceSamples:3,priceRange:"980–1,390 Kč",priceDate:"2026-09-22",priceSource:"Aukro completed sales",priceSourceUrl:"https://aukro.cz/graficka-karta-sapphire-pulse-rx-580-8-gb-7133711639",performance:18,architecture:"Polaris",vram:"8 GB GDDR5",memoryBus:"256-bit",tdp:"185 W",release:"2017",fps:{1080:45,1440:30,2160:15}},
 {id:"cpu-7800x3d",type:"CPU",name:"Ryzen 7 7800X3D",maker:"AMD",price:null,performance:95,architecture:"Zen 4",cores:"8 / 16",socket:"AM5",tdp:"120 W",release:"2023"},
 {id:"cpu-9800x3d",type:"CPU",name:"Ryzen 7 9800X3D",maker:"AMD",price:null,performance:100,architecture:"Zen 5",cores:"8 / 16",socket:"AM5",tdp:"120 W",release:"2024"},
 {id:"cpu-i7-14700k",type:"CPU",name:"Core i7-14700K",maker:"Intel",price:null,performance:91,architecture:"Raptor Lake Refresh",cores:"20 / 28",socket:"LGA1700",tdp:"125 W base",release:"2023"},
 {id:"cpu-r5-7600",type:"CPU",name:"Ryzen 5 7600",maker:"AMD",price:null,performance:69,architecture:"Zen 4",cores:"6 / 12",socket:"AM5",tdp:"65 W",release:"2023"},
 {id:"cpu-e5-2650v2",type:"CPU",name:"Xeon E5-2650 v2",maker:"Intel",price:null,performance:22,architecture:"Ivy Bridge-EP",cores:"8 / 16",socket:"LGA2011",tdp:"95 W",release:"2013"},
 {id:"ram-ddr5-32",type:"RAM",name:"Vengeance DDR5 32GB",maker:"Corsair",price:null,performance:80,capacity:"32 GB",speed:"6000 MT/s",typeName:"DDR5",latency:"CL30",release:"2024"},
 {id:"ram-ddr4-32",type:"RAM",name:"Fury Beast DDR4 32GB",maker:"Kingston",price:null,performance:55,capacity:"32 GB",speed:"3200 MT/s",typeName:"DDR4",latency:"CL16",release:"2022"},
 {id:"mb-b650",type:"Motherboard",name:"B650 Tomahawk WiFi",maker:"MSI",price:null,performance:80,chipset:"B650",socket:"AM5",memory:"DDR5",form:"ATX",release:"2022"},
 {id:"mb-b550",type:"Motherboard",name:"B550 AORUS Elite V2",maker:"Gigabyte",price:null,performance:62,chipset:"B550",socket:"AM4",memory:"DDR4",form:"ATX",release:"2020"},
 {id:"ssd-990pro",type:"SSD",name:"990 PRO 2TB",maker:"Samsung",price:null,performance:98,capacity:"2 TB",interface:"PCIe 4.0 NVMe",read:"7,450 MB/s",write:"6,900 MB/s",release:"2023"},
 {id:"ssd-sata",type:"SSD",name:"SU650 512GB",maker:"ADATA",price:null,performance:28,capacity:"512 GB",interface:"SATA III",read:"520 MB/s",write:"450 MB/s",release:"2017"},
 {id:"psu-rm850x",type:"PSU",name:"RM850x 850W",maker:"Corsair",price:null,performance:90,wattage:"850 W",efficiency:"80+ Gold",modular:"Fully modular",release:"2024"},
 {id:"psu-cx550",type:"PSU",name:"CX550 550W",maker:"Corsair",price:null,performance:58,wattage:"550 W",efficiency:"80+ Bronze",modular:"Non-modular",release:"2021"},
 {id:"cooler-peerless",type:"Cooling",name:"Peerless Assassin 120 SE",maker:"Thermalright",price:null,performance:85,coolingType:"Air cooler",height:"155 mm",socket:"AM4 / AM5 / LGA1700",release:"2022"},
 {id:"cooler-h100i",type:"Cooling",name:"iCUE H100i 240mm",maker:"Corsair",price:null,performance:90,coolingType:"240 mm AIO",radiator:"240 mm",socket:"AM4 / AM5 / LGA1700",release:"2023"},

 // Additional GPU models
 {id:"gpu-rtx4060ti",type:"GPU",name:"GeForce RTX 4060 Ti 8GB",maker:"NVIDIA",price:null,performance:42,architecture:"Ada Lovelace",vram:"8 GB GDDR6",memoryBus:"128-bit",tdp:"160 W",release:"2023"},
 {id:"gpu-rtx4060",type:"GPU",name:"GeForce RTX 4060",maker:"NVIDIA",price:null,performance:34,architecture:"Ada Lovelace",vram:"8 GB GDDR6",memoryBus:"128-bit",tdp:"115 W",release:"2023"},
 {id:"gpu-rtx3060",type:"GPU",name:"GeForce RTX 3060 12GB",maker:"NVIDIA",price:null,performance:32,architecture:"Ampere",vram:"12 GB GDDR6",memoryBus:"192-bit",tdp:"170 W",release:"2021"},
 {id:"gpu-rtx2060",type:"GPU",name:"GeForce RTX 2060 6GB",maker:"NVIDIA",price:null,performance:24,architecture:"Turing",vram:"6 GB GDDR6",memoryBus:"192-bit",tdp:"160 W",release:"2019"},
 {id:"gpu-gtx1660s",type:"GPU",name:"GeForce GTX 1660 SUPER",maker:"NVIDIA",price:null,performance:22,architecture:"Turing",vram:"6 GB GDDR6",memoryBus:"192-bit",tdp:"125 W",release:"2019"},
 {id:"gpu-gtx1080ti",type:"GPU",name:"GeForce GTX 1080 Ti",maker:"NVIDIA",price:null,performance:29,architecture:"Pascal",vram:"11 GB GDDR5X",memoryBus:"352-bit",tdp:"250 W",release:"2017"},
 {id:"gpu-rx7600",type:"GPU",name:"Radeon RX 7600",maker:"AMD",price:null,performance:35,architecture:"RDNA 3",vram:"8 GB GDDR6",memoryBus:"128-bit",tdp:"165 W",release:"2023"},
 {id:"gpu-rx6700xt",type:"GPU",name:"Radeon RX 6700 XT",maker:"AMD",price:null,performance:43,architecture:"RDNA 2",vram:"12 GB GDDR6",memoryBus:"192-bit",tdp:"230 W",release:"2021"},
 {id:"gpu-rx6600",type:"GPU",name:"Radeon RX 6600",maker:"AMD",price:null,performance:27,architecture:"RDNA 2",vram:"8 GB GDDR6",memoryBus:"128-bit",tdp:"132 W",release:"2021"},
 // Additional CPU models
 {id:"cpu-r7-5700x3d",type:"CPU",name:"Ryzen 7 5700X3D",maker:"AMD",price:null,performance:77,architecture:"Zen 3 with 3D V-Cache",cores:"8 / 16",socket:"AM4",tdp:"105 W",release:"2024"},
 {id:"cpu-r7-5800x",type:"CPU",name:"Ryzen 7 5800X",maker:"AMD",price:null,performance:62,architecture:"Zen 3",cores:"8 / 16",socket:"AM4",tdp:"105 W",release:"2020"},
 {id:"cpu-r5-5600",type:"CPU",name:"Ryzen 5 5600",maker:"AMD",price:null,performance:53,architecture:"Zen 3",cores:"6 / 12",socket:"AM4",tdp:"65 W",release:"2022"},
 {id:"cpu-r5-3600",type:"CPU",name:"Ryzen 5 3600",maker:"AMD",price:null,performance:39,architecture:"Zen 2",cores:"6 / 12",socket:"AM4",tdp:"65 W",release:"2019"},
 {id:"cpu-i5-12400f",type:"CPU",name:"Core i5-12400F",maker:"Intel",price:null,performance:55,architecture:"Alder Lake",cores:"6 / 12",socket:"LGA1700",tdp:"65 W base",release:"2022"},
 {id:"cpu-i5-13400f",type:"CPU",name:"Core i5-13400F",maker:"Intel",price:null,performance:64,architecture:"Raptor Lake",cores:"10 / 16",socket:"LGA1700",tdp:"65 W base",release:"2023"},
 {id:"cpu-i5-14600k",type:"CPU",name:"Core i5-14600K",maker:"Intel",price:null,performance:83,architecture:"Raptor Lake Refresh",cores:"14 / 20",socket:"LGA1700",tdp:"125 W base",release:"2023"},
 {id:"cpu-i5-13600k",type:"CPU",name:"Core i5-13600K",maker:"Intel",price:null,performance:80,architecture:"Raptor Lake",cores:"14 / 20",socket:"LGA1700",tdp:"125 W base",release:"2022"},
 {id:"cpu-i3-12100f",type:"CPU",name:"Core i3-12100F",maker:"Intel",price:null,performance:42,architecture:"Alder Lake",cores:"4 / 8",socket:"LGA1700",tdp:"58 W base",release:"2022"},
 // Additional memory
 {id:"ram-ddr4-16",type:"RAM",name:"Fury Beast DDR4 16GB",maker:"Kingston",price:null,performance:42,capacity:"16 GB",speed:"3200 MT/s",typeName:"DDR4",latency:"CL16",release:"2021"},
 {id:"ram-ddr5-16",type:"RAM",name:"Vengeance DDR5 16GB",maker:"Corsair",price:null,performance:55,capacity:"16 GB",speed:"5600 MT/s",typeName:"DDR5",latency:"CL36",release:"2023"},
 {id:"ram-ddr4-64",type:"RAM",name:"Vengeance DDR4 64GB",maker:"Corsair",price:null,performance:58,capacity:"64 GB",speed:"3200 MT/s",typeName:"DDR4",latency:"CL16",release:"2022"},
 // Additional motherboards
 {id:"mb-b450",type:"Motherboard",name:"B450 Tomahawk MAX",maker:"MSI",price:null,performance:48,chipset:"B450",socket:"AM4",memory:"DDR4",form:"ATX",release:"2019"},
 {id:"mb-a520",type:"Motherboard",name:"A520M-A PRO",maker:"MSI",price:null,performance:35,chipset:"A520",socket:"AM4",memory:"DDR4",form:"Micro-ATX",release:"2020"},
 {id:"mb-b760",type:"Motherboard",name:"B760 Gaming X DDR4",maker:"Gigabyte",price:null,performance:62,chipset:"B760",socket:"LGA1700",memory:"DDR4",form:"ATX",release:"2023"},
 {id:"mb-z790",type:"Motherboard",name:"Z790 Tomahawk WiFi",maker:"MSI",price:null,performance:85,chipset:"Z790",socket:"LGA1700",memory:"DDR5",form:"ATX",release:"2022"},
 {id:"mb-x670e",type:"Motherboard",name:"X670E AORUS Master",maker:"Gigabyte",price:null,performance:94,chipset:"X670E",socket:"AM5",memory:"DDR5",form:"E-ATX",release:"2022"},
 // Additional SSDs
 {id:"ssd-sn770",type:"SSD",name:"WD Black SN770 1TB",maker:"Western Digital",price:null,performance:75,capacity:"1 TB",interface:"PCIe 4.0 NVMe",read:"5,150 MB/s",write:"4,900 MB/s",release:"2022"},
 {id:"ssd-p3plus",type:"SSD",name:"Crucial P3 Plus 1TB",maker:"Crucial",price:null,performance:70,capacity:"1 TB",interface:"PCIe 4.0 NVMe",read:"5,000 MB/s",write:"3,600 MB/s",release:"2022"},
 {id:"ssd-870evo",type:"SSD",name:"870 EVO 1TB",maker:"Samsung",price:null,performance:35,capacity:"1 TB",interface:"SATA III",read:"560 MB/s",write:"530 MB/s",release:"2021"},
 // Additional power supplies
 {id:"psu-rm650e",type:"PSU",name:"RM650e 650W",maker:"Corsair",price:null,performance:72,wattage:"650 W",efficiency:"80+ Gold",modular:"Fully modular",release:"2023"},
 {id:"psu-purepower12m",type:"PSU",name:"Pure Power 12 M 750W",maker:"be quiet!",price:null,performance:82,wattage:"750 W",efficiency:"80+ Gold",modular:"Fully modular",release:"2023"},
 // Additional cooling
 {id:"cooler-ak400",type:"Cooling",name:"AK400",maker:"DeepCool",price:null,performance:58,coolingType:"Air cooler",height:"155 mm",socket:"AM4 / AM5 / LGA1700",release:"2022"},
 {id:"cooler-nhd15",type:"Cooling",name:"NH-D15",maker:"Noctua",price:null,performance:91,coolingType:"Air cooler",height:"165 mm",socket:"AM4 / AM5 / LGA1700",release:"2014"},
 {id:"cooler-lf3-360",type:"Cooling",name:"Liquid Freezer III 360",maker:"ARCTIC",price:null,performance:96,coolingType:"360 mm AIO",radiator:"360 mm",socket:"AM4 / AM5 / LGA1700",release:"2024"}

];
