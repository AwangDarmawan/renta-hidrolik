
export type RentalProjectItem = {
  name: string;
  image: string;
  alt: string;
  description: string;
};

export type RentalProjectGroup = {
  slug: string;
  projects: RentalProjectItem[];
};

export const RentalProject: RentalProjectGroup[] = [
  {
    slug: "jacking-50-ton",
    projects: [
      {
        name: "Proyek Jacking 50 ton",
        image: "/Images/projek50.webp",
        alt: "Project weighing Bekapai artificial lift Pertamina Hulu Mahakam (PHM)",
        description:
          "Indonesia Projek Logistik turut mendukung proyek Weighing Bekapai dengan menyediakan 4 unit Hydraulic Jack 50 Ton dan 1 unit EVO823180 W untuk menunjang pekerjaan pengangkatan dan penimbangan beban. Berlokasi di PT Meindo Elang Indah, Handil, Balikpapan, proyek ini menjadi salah satu bentuk dukungan IPL dalam menyediakan solusi peralatan hidrolik untuk kebutuhan industri minyak dan gas.",
      },
    ],
  },
  // {
  //   slug: "jacking-100-ton",
  //   projects: [
  //     {
  //       name: "Project Weighing Bekapai – Pertamina Hulu Mahakam",
  //       image: "/Images/projek50.webp",
  //       alt: "Project Weighing Bekapai menggunakan Hydraulic Jack 50 Ton",
  //       description: "Indonesia Projek Logistik turut mendukung proyek Weighing Bekapai dengan menyediakan 4 unit Hydraulic Jack 50 Ton dan 1 unit EVO823180 W untuk menunjang pekerjaan pengangkatan dan penimbangan beban. Berlokasi di PT Meindo Elang Indah, Handil, Balikpapan, proyek ini menjadi salah satu bentuk dukungan IPL dalam menyediakan solusi peralatan hidrolik untuk kebutuhan industri minyak dan gas.",
  //     },
  //     {
  //       name: "Project Jacking Kiln Indocement – Cibinong",
  //       image: "/Images/projek500.webp",
  //       alt: "Project Jacking Kiln Indocement menggunakan Hydraulic Jack 500 Ton",
  //       description: "Indonesia Projek Logistik mendukung pekerjaan jacking kiln Indocement Cibinong dengan menyediakan 4 unit Hydraulic Jack kapasitas 500 Ton dan 1 unit EVO823180 W Synchronous Lifting System. Peralatan ini digunakan untuk menunjang proses pengangkatan kiln dengan beban sekitar 2.000 ton secara terkoordinasi, stabil, dan presisi",
  //     },
  //   ],
  // },
  {
    slug: "jacking-200-ton",
    projects: [
      {
        name: "Proyek Penggantian Bearing Shiploader Crane – PLTU Rembang, Jawa Tengah",
        image: "/Images/projek200.webp",
        alt: "Proyek Penggantian Bearing Shiploader Crane – PLTU Rembang, Jawa Tengah",
        description:
          "Indonesia Projek Logistik mendukung pekerjaan penggantian bearing Shiploader Crane di PLTU Rembang dengan menyediakan 1 unit ZG6 Hydraulic Powerpack dan 4 unit Hydraulic Jack RR2006 kapasitas 200 Ton. Dukungan peralatan hidrolik ini membantu menunjang proses pengangkatan beban berat selama pekerjaan perawatan dan penggantian komponen crane.",
      },
    ],
  },
  {
    slug: "jacking-500-ton",
     projects: [
      {
        name: "Project Jacking Kiln Indocement – Cibinong",
        image: "/Images/projek500.webp",
        alt: "Proyek weighing dan hydraulic jacking down kapal selam Cakra 401 di dry dock PT PAL Surabaya",
        description:
          "Indonesia Projek Logistik mendukung pekerjaan jacking kiln Indocement Cibinong dengan menyediakan 4 unit Hydraulic Jack kapasitas 500 Ton dan 1 unit EVO823180 W Synchronous Lifting System. Peralatan ini digunakan untuk menunjang proses pengangkatan kiln dengan beban sekitar 2.000 ton secara terkoordinasi, stabil, dan presisi.",
      },
    ],
  },
{
  slug: "evo-series",
    projects: [
      {
        name: "Project Weighing Bekapai – Pertamina Hulu Mahakam",
        image: "/Images/projek50.webp",
        alt: "Project Weighing Bekapai menggunakan Hydraulic Jack 50 Ton",
        description: "Indonesia Projek Logistik turut mendukung proyek Weighing Bekapai dengan menyediakan 4 unit Hydraulic Jack 50 Ton dan 1 unit EVO823180 W untuk menunjang pekerjaan pengangkatan dan penimbangan beban. Berlokasi di PT Meindo Elang Indah, Handil, Balikpapan, proyek ini menjadi salah satu bentuk dukungan IPL dalam menyediakan solusi peralatan hidrolik untuk kebutuhan industri minyak dan gas.",
      },
      {
        name: "Project Jacking Kiln Indocement – Cibinong",
        image: "/Images/projek500.webp",
        alt: "Project Jacking Kiln Indocement menggunakan Hydraulic Jack 500 Ton",
        description: "Indonesia Projek Logistik mendukung pekerjaan jacking kiln Indocement Cibinong dengan menyediakan 4 unit Hydraulic Jack kapasitas 500 Ton dan 1 unit EVO823180 W Synchronous Lifting System. Peralatan ini digunakan untuk menunjang proses pengangkatan kiln dengan beban sekitar 2.000 ton secara terkoordinasi, stabil, dan presisi",
      },
    ],
},
  {
    slug: "ZG6-elektrical-power-pack",
     projects: [
      {
        name: "Proyek Penggantian Bearing Shiploader Crane – PLTU Rembang, Jawa Tengah",
        image: "/Images/projek200.webp",
        alt: "Proyek Penggantian Bearing Shiploader Crane – PLTU Rembang, Jawa Tengah",
        description:
          "Indonesia Projek Logistik mendukung pekerjaan penggantian bearing Shiploader Crane di PLTU Rembang dengan menyediakan 1 unit ZG6 Hydraulic Powerpack dan 4 unit Hydraulic Jack RR2006 kapasitas 200 Ton. Dukungan peralatan hidrolik ini membantu menunjang proses pengangkatan beban berat selama pekerjaan perawatan dan penggantian komponen crane.",
      },
    ],
  },
];