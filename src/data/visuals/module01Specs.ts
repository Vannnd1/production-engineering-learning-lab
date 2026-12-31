import type { ComponentSpec } from '../../components/visuals';
import { INDUSTRIAL_ASSETS, MANUFACTURER_REFS } from './industrialAssets';

export const FRIDGE_COMPONENT_SPECS: ComponentSpec[] = [
  {
    id: 'compressor',
    name: 'Compressor (Kompresor)',
    shortLabel: 'Compressor',
    tone: 'gray',
    shapeAndLocation:
      'Tabung baja tertutup berbentuk kubah/silinder gelap, terpasang di ruang mesin bagian bawah-belakang kulkas di atas dudukan karet peredam getaran.',
    function:
      'Memompa dan memampatkan uap refrigeran agar bersirkulasi terus-menerus dalam siklus pendinginan.',
    howItWorks:
      'Motor listrik di dalam tabung menggerakkan pompa yang mengisap gas refrigeran bertekanan rendah dari evaporator lalu memampatkannya menjadi gas bertekanan dan bersuhu tinggi menuju kondensor.',
    relationships:
      'Terhubung ke pipa isap dari Evaporator, pipa tekan menuju Condenser, dan kabel daya/protektor dari sistem kontrol listrik.',
    potentialIssues:
      'Getaran berlebih jika dudukan karet kendur, bunyi abnormal, panas berlebih (overheat), atau sambungan pipa retak akibat tegangan mekanis.',
    peRelevance:
      'Menjadi fokus pada stasiun Final Assembly dan pengujian kebisingan, arus listrik, serta kebocoran. Data reject & waktu siklus pemasangan dipantau PE.',
    referenceImage: {
      src: INDUSTRIAL_ASSETS.compressorCutaway,
      alt: 'Cutaway internal hermetic compressor kulkas',
      caption: 'Potongan internal hermetic compressor: stator tembaga, rotor, poros engkol, piston, katup buluh (reed valve), dan pegas peredam.',
    },
    officialReference: MANUFACTURER_REFS.panasonicFridge,
  },
  {
    id: 'condenser',
    name: 'Condenser (Kondensor)',
    shortLabel: 'Condenser',
    tone: 'amber',
    shapeAndLocation:
      'Pipa berliku (coil) panjang dengan kisi/sirip pelepas panas, umumnya berada di sisi belakang bodi luar, di bawah dekat kompresor, atau terintegrasi di balik dinding samping kabinet.',
    function:
      'Membuang panas yang dibawa refrigeran ke udara lingkungan sekitar sehingga gas refrigeran berubah menjadi cairan.',
    howItWorks:
      'Gas refrigeran panas bertekanan tinggi mengalir melewati pipa panjang; panas berpindah melalui dinding pipa ke udara luar hingga refrigeran mengembun (kondensasi).',
    relationships:
      'Menerima gas panas dari Compressor dan mengalirkan cairan bertekanan tinggi ke filter drier lalu Capillary Tube.',
    potentialIssues:
      'Sirip penyok saat handling, sambungan las/brazing bocor, atau aliran udara terhambat sehingga suhu pembuangan naik dan beban kompresor berat.',
    peRelevance:
      'Dipantau melalui inspeksi kualitas brazing, hasil Leak Testing, serta uji distribusi suhu dan konsumsi energi.',
  },
  {
    id: 'evaporator',
    name: 'Evaporator',
    shortLabel: 'Evaporator',
    tone: 'blue',
    shapeAndLocation:
      'Rangkaian pipa dan sirip aluminium/tembaga di bagian dalam belakang kompartemen freezer (tertutup cover saluran udara pada tipe tertentu).',
    function:
      'Menyerap panas dari udara di dalam ruang penyimpanan kulkas sehingga suhu interior turun.',
    howItWorks:
      'Refrigeran cair dingin bertekanan rendah menguap di dalam coil evaporator sambil menyerap panas dari udara yang ditiupkan atau bersirkulasi melewatinya.',
    relationships:
      'Menerima cairan dingin dari Capillary Tube, berpasangan dengan Fan untuk distribusi udara dingin, dan mengirim uap kembali ke Compressor.',
    potentialIssues:
      'Sirip bengkok, kebocoran mikro pada pipa, pembekuan bunga es berlebih bila saluran drainase/defrost bermasalah, atau aliran udara tersumbat.',
    peRelevance:
      'Pemasangan yang presisi menjaga kinerja pendinginan. PE memantau hasil uji suhu ruang dan tren reject kebocoran evaporator.',
  },
  {
    id: 'capillary',
    name: 'Capillary Tube (Pipa Kapiler)',
    shortLabel: 'Capillary Tube',
    tone: 'blue',
    shapeAndLocation:
      'Pipa tembaga berdiameter sangat kecil yang sering digulung rapi di sepanjang jalur pipa belakang/bawah menuju evaporator.',
    function:
      'Menurunkan tekanan refrigeran secara drastis (ekspansi) serta mengatur laju aliran refrigeran masuk ke evaporator.',
    howItWorks:
      'Gesekan dan penyempitan penampang pipa membuat tekanan cairan turun cepat sebelum memasuki ruang evaporator sehingga siap menguap pada suhu rendah.',
    relationships:
      'Berada di antara keluaran Condenser (melalui filter drier) dan saluran masuk Evaporator.',
    potentialIssues:
      'Tertekuk (kinking), tersumbat kotoran/kelembapan (moisture plugging) akibat proses vakum yang kurang bersih.',
    peRelevance:
      'Menjelaskan mengapa tahap Vacuum Process sebelum Refrigerant Charging wajib ketat dan terdokumentasi.',
  },
  {
    id: 'piping',
    name: 'Refrigerant Piping (Pipa Refrigeran)',
    shortLabel: 'Piping',
    tone: 'gray',
    shapeAndLocation:
      'Jaringan pipa tembaga/aluminium yang menghubungkan ruang mesin belakang bawah ke area kondensor, kapiler, dan evaporator di dalam kabinet.',
    function:
      'Menjadi jalur tertutup (closed loop) bagi aliran refrigeran agar tidak bocor maupun terkontaminasi udara luar.',
    howItWorks:
      'Menyalurkan fluida kerja melewati empat fase siklus (kompresi, kondensasi, ekspansi, evaporasi) pada perbedaan tekanan tinggi dan rendah.',
    relationships:
      'Menghubungkan seluruh komponen sistem pendingin: Compressor, Condenser, Capillary Tube, dan Evaporator.',
    potentialIssues:
      'Kebocoran pada sambungan brazing/flare, pipa tergores/penyok, atau kelelahan getaran jangka panjang.',
    peRelevance:
      'Panasonic Global secara publik mendokumentasikan pengujian ketahanan pipa tembaga (Copper Pipe Durability) sebagai bagian jaminan kualitas.',
    officialReference: MANUFACTURER_REFS.panasonicTest,
  },
  {
    id: 'thermostat',
    name: 'Thermostat / Temperature Sensor',
    shortLabel: 'Thermostat / Sensor',
    tone: 'blue',
    shapeAndLocation:
      'Kotak pengatur atau sensor termistor kecil yang terpasang di dinding dalam kompartemen pendingin atau jalur aliran udara.',
    function:
      'Mendeteksi suhu ruang dalam dan memberi sinyal kapan sistem pendingin perlu bekerja lebih aktif atau berhenti sementara.',
    howItWorks:
      'Perubahan suhu mengubah respons mekanis/resistansi sensor sehingga modul kontrol menyalakan atau mematikan kompresor sesuai rentang suhu target.',
    relationships:
      'Terhubung ke kabel harness menuju kontrol listrik dan memengaruhi siklus kerja Compressor serta Fan.',
    potentialIssues:
      'Posisi pemasangan bergeser, konektor harness longgar, atau pembacaan menyimpang sehingga ruang terlalu dingin atau kurang dingin.',
    peRelevance:
      'Akurasi posisi sensor dan pemeriksaan konektor dipastikan lewat checklist stasiun kerja serta verifikasi cooling performance test.',
  },
  {
    id: 'fan',
    name: 'Fan (Kipas Sirkulasi)',
    shortLabel: 'Fan',
    tone: 'green',
    shapeAndLocation:
      'Baling-baling kecil berpenggerak motor listrik di dekat evaporator (evaporator fan) dan pada beberapa tipe juga di dekat kompresor/kondensor.',
    function:
      'Mempercepat sirkulasi udara dingin ke seluruh rak interior atau membantu membuang panas di ruang mesin.',
    howItWorks:
      'Baling-baling berputar mendorong udara melewati sirip evaporator lalu menyalurkannya melalui saluran udara (air duct) ke kompartemen freezer dan chiller.',
    relationships:
      'Bekerja bersama Evaporator, saluran udara Inner Liner, switch pintu, serta sistem kontrol suhu.',
    potentialIssues:
      'Putaran bising, baling-baling tergesek casing, atau konektor tidak terpasang rapat saat perakitan.',
    peRelevance:
      'Salah satu sumber potensial temuan pada uji kebisingan (Operating Noise) dan distribusi suhu.',
  },
  {
    id: 'gasket',
    name: 'Door Gasket (Karet Perapat Pintu)',
    shortLabel: 'Door Gasket',
    tone: 'gray',
    shapeAndLocation:
      'Profil karet/PVC fleksibel berisi pita magnet di sekeliling sisi dalam pintu kulkas yang menempel pada tepi depan kabinet.',
    function:
      'Menutup rapat celah antara pintu dan kabinet agar udara dingin tidak keluar dan udara lembap luar tidak masuk.',
    howItWorks:
      'Pita magnet menarik gasket menempel merata ke rangka baja depan kabinet ketika pintu ditutup.',
    relationships:
      'Menempel pada alur tepi Inner Door dan bertemu permukaan flensa depan Outer Cabinet.',
    potentialIssues:
      'Gasket terlipat, magnet tidak menempel rata, atau celah timbul akibat pintu miring (misalignment).',
    peRelevance:
      'Celah kecil menyebabkan embun/bunga es dan pemborosan energi. Dipantau lewat inspeksi kerapatan pintu & kesejajaran engsel.',
  },
  {
    id: 'inner-liner',
    name: 'Inner Liner (Dinding Plastik Dalam)',
    shortLabel: 'Inner Liner',
    tone: 'blue',
    shapeAndLocation:
      'Cangkang plastik licin membentuk ruang penyimpanan freezer dan chiller di bagian dalam kabinet.',
    function:
      'Membentuk kompartemen higienis, mudah dibersihkan, dan menjadi dinding dalam bagi rongga insulasi busa.',
    howItWorks:
      'Dibentuk dari lembaran plastik termoplastik (mis. HIPS/ABS secara umum) menggunakan proses Vacuum Forming lalu dirakit dengan mullion dan bracket.',
    relationships:
      'Mengapit lapisan Insulation Foam bersama Outer Cabinet; menopang rak, evaporator, lampu, dan thermostat.',
    potentialIssues:
      'Ketebalan sudut menipis saat forming, retak halus, goresan kosmetik, atau penyusutan dimensi yang mengganggu pemasangan di jig kabinet.',
    peRelevance:
      'Output Tahap 1–2 alur historis PMI; cacat dimensi di liner berdampak langsung ke kelancaran perakitan kabinet dan foaming.',
  },
  {
    id: 'insulation-foam',
    name: 'Insulation Foam (Busa PU)',
    shortLabel: 'Insulation Foam',
    tone: 'amber',
    shapeAndLocation:
      'Lapisan busa kaku padat berwarna krem/kuning pucat yang memenuhi seluruh rongga di antara Outer Cabinet dan Inner Liner (serta di dalam pintu).',
    function:
      'Menghambat perpindahan panas dari luar ke dalam sekaligus merekatkan struktur logam dan plastik menjadi kabinet yang kaku.',
    howItWorks:
      'Dua cairan kimia dicampur lalu disuntikkan ke rongga tertutup; reaksi kimia mengembangkannya mengisi celah sempit sebelum mengeras (curing).',
    relationships:
      'Terikat langsung pada dinding dalam Outer Cabinet dan sisi luar Inner Liner; dikunci jig saat proses foaming.',
    potentialIssues:
      'Rongga udara (void), distribusi tidak merata, densitas rendah, atau dinding menggelembung jika tekanan/jig tidak terkendali.',
    peRelevance:
      'Cacat foaming bersifat tersembunyi (hidden defect) sehingga pengawasan parameter oleh personel berwenang & inspeksi visual/berat sangat penting bagi PE.',
    referenceImage: {
      src: INDUSTRIAL_ASSETS.fridgeCutaway,
      alt: 'Penampang 3D kulkas menunjukkan lapisan busa PU di kabinet dan pintu',
      caption: 'Lapisan insulasi busa polyurethane (kuning krem) mengisi rapat rongga di antara outer steel cabinet dan inner liner serta rongga pintu.',
    },
    officialReference: MANUFACTURER_REFS.panasonicFridge,
  },
];

export const DOOR_COMPONENT_SPECS: ComponentSpec[] = [
  {
    id: 'door-panel',
    name: 'Door Panel (Panel Luar Pintu)',
    shortLabel: 'Door Panel',
    tone: 'gray',
    shapeAndLocation:
      'Lembaran logam terluar yang sudah dipotong, dilubangi, dan ditekuk membentuk muka depan pintu kulkas.',
    function:
      'Memberikan kekuatan mekanis, perlindungan permukaan, dan estetika utama produk yang dilihat konsumen.',
    howItWorks:
      'Melalui proses Sheet Metal Processing (cutting, bending, pressing) agar sudut dan dudukan engsel presisi.',
    relationships:
      'Menjadi sisi luar rongga insulasi yang disatukan dengan Door Cap, Handle, dan Door Liner.',
    potentialIssues: 'Penyok kecil (dent), baret permukaan, atau tepi tajam (burr) pada sudut tekukan.',
    peRelevance: 'Bagian kosmetik sensitif; cacat permukaan sering langsung diklasifikasikan NG dan menaikkan scrap/rework.',
  },
  {
    id: 'door-liner',
    name: 'Door Liner (Inner Door)',
    shortLabel: 'Door Liner',
    tone: 'blue',
    shapeAndLocation:
      'Panel plastik bagian dalam pintu dengan cekungan/tumpuan rak botol dan alur dudukan gasket di sekeliling tepinya.',
    function:
      'Membentuk sisi dalam pintu, menampung rak pintu, dan mengunci posisi gasket magnetik.',
    howItWorks:
      'Umumnya dibuat melalui Vacuum Forming lembaran plastik lalu dipotong tepinya (trimming).',
    relationships:
      'Mengapit Insulation Foam bersama Door Panel dan menjadi tempat terpasangnya Door Gasket.',
    potentialIssues: 'Pecah/retak di alur gasket, ketebalan dinding tidak rata, atau ukuran melengkung (warping).',
    peRelevance: 'Alur paralel dari Tahap 1 ke Tahap 4 (alur historis PMI); keterlambatan inner door bisa membuat lini pintu berhenti (starvation).',
  },
  {
    id: 'door-foam',
    name: 'Insulation Foam Pintu',
    shortLabel: 'Insulation Foam',
    tone: 'amber',
    shapeAndLocation:
      'Lapisan busa polyurethane kaku di dalam rongga antara Door Panel dan Door Liner.',
    function:
      'Mencegah panas masuk lewat area pintu dan memperkuat kekakuan pintu agar tidak mudah melintir.',
    howItWorks:
      'Diinjeksikan ketika Door Panel dan Door Liner sudah terkunci di dalam jig foaming pintu hingga mengeras.',
    relationships: 'Menyatukan Door Panel dan Door Liner secara struktural dan termal.',
    potentialIssues: 'Void di sudut pintu atau busa meluap ke jalur engsel/gasket.',
    peRelevance: 'Distribusi merata mencegah kondensasi di permukaan depan pintu; PE memantau defect & konsistensi berat pintu.',
  },
  {
    id: 'door-gasket',
    name: 'Door Gasket (Karet Magnetik)',
    shortLabel: 'Door Gasket',
    tone: 'gray',
    shapeAndLocation:
      'Strip karet berprofil lipat yang terpasang melingkar pada sisi dalam Door Liner.',
    function:
      'Menutup rapat celah pintu terhadap kabinet sehingga udara dingin tidak bocor.',
    howItWorks:
      'Sisipan magnet di dalam karet menempel otomatis ke bingkai depan logam kabinet.',
    relationships: 'Terpasang di alur Door Liner dan menempel ke tepi depan Outer Cabinet.',
    potentialIssues: 'Sudut terlipat, robek saat pemasangan, atau daya tarik magnet tidak merata.',
    peRelevance: 'Diperiksa secara visual & uji kerapatan (mis. tes selip kertas generik) sebelum unit masuk uji akhir.',
  },
  {
    id: 'door-handle',
    name: 'Handle (Pegangan Pintu)',
    shortLabel: 'Handle',
    tone: 'blue',
    shapeAndLocation:
      'Pegangan ergonomis berbahan plastik kuat atau logam yang terpasang di sisi samping/depan atau model recessed pada pintu.',
    function: 'Memudahkan pengguna membuka dan menutup pintu dengan gaya yang seimbang.',
    howItWorks:
      'Dipasang dengan baut/klip pada dudukan khusus di panel pintu atau rangka Door Cap.',
    relationships: 'Terhubung langsung ke Door Panel / Door Cap dan menerima beban tarik berulang.',
    potentialIssues: 'Kendur, tidak sejajar, atau goresan akibat alat kencang saat perakitan.',
    peRelevance: 'Pemasangan dipandu standar torsi/urutan kerja agar kokoh dan tidak merusak cat panel.',
  },
  {
    id: 'door-cap',
    name: 'Door Cap & Hinge Bracket',
    shortLabel: 'Cap & Hinge',
    tone: 'green',
    shapeAndLocation:
      'Tutup plastik penutup tepi atas/bawah pintu yang memiliki lubang poros engsel (hinge) untuk menempel ke kabinet.',
    function:
      'Menutup tepi potongan panel, mengunci bentuk pintu, dan menjadi titik tumpu putaran engsel.',
    howItWorks:
      'Lubang poros engsel pada door cap dipasang sejajar dengan pin engsel yang menempel pada kabinet.',
    relationships:
      'Menghubungkan Door Panel, Door Liner, dan engsel utama pada kabinet kulkas.',
    potentialIssues: 'Celah tidak rata antar-cap, pin engsel miring, atau pintu turun/susah menutup.',
    peRelevance: 'Kesejajaran pintu memengaruhi kualitas kosmetik dan efektivitas perapatan gasket.',
  },
];

export const FINAL_ASSEMBLY_SPECS: ComponentSpec[] = [
  {
    id: 'fa-cabinet',
    name: '1. Kabinet Berinsulasi (Output Tahap 3)',
    shortLabel: 'Kabinet',
    tone: 'gray',
    shapeAndLocation: 'Unit bodi utama yang sudah berisi busa PU keras di antara outer cabinet dan inner liner.',
    function: 'Menjadi rangka struktural tempat seluruh komponen pendingin, listrik, dan pintu dirakit.',
    howItWorks: 'Berjalan di atas conveyor lini Final Assembly sebagai unit induk.',
    relationships: 'Menerima sub-unit cooling, wiring, pintu, dan aksesori interior.',
    potentialIssues: 'Lubang baut tertutup sisa busa atau dinding penyok sebelum masuk lini akhir.',
    peRelevance: 'Inspeksi penerimaan (receiving check) mencegah defect hulu mengganggu waktu siklus Final Assembly.',
  },
  {
    id: 'fa-cooling',
    name: '2. Sub-Unit Kompresor & Ruang Mesin',
    shortLabel: 'Kompresor',
    tone: 'amber',
    shapeAndLocation: 'Bagian bawah-belakang kabinet di atas pelat dudukan ruang mesin.',
    function: 'Menempatkan jantung sistem pendingin dan peredam getaran.',
    howItWorks: 'Dipasang dengan grommet karet & baut lalu disambungkan ke pipa pendingin oleh teknisi/station brazing.',
    relationships: 'Menyambung ke pipa kondensor, pipa isap evaporator, dan kabel daya.',
    potentialIssues: 'Dudukan miring, baut kurang kencang, atau pipa tegang saat disambung.',
    peRelevance: 'Waktu operasi di stasiun ini sering krusial terhadap keseimbangan lini (line balancing).',
  },
  {
    id: 'fa-evap-fan',
    name: '3. Evaporator & Fan Interior',
    shortLabel: 'Evap & Fan',
    tone: 'blue',
    shapeAndLocation: 'Bagian dalam kompartemen freezer dan saluran udara belakang.',
    function: 'Menyerap panas ruang dalam dan mendistribusikan udara dingin.',
    howItWorks: 'Dipasang di bracket dinding inner liner lalu ditutup panel saluran udara (air duct cover).',
    relationships: 'Terhubung ke pipa kapiler/isap, kabel sensor defrost, serta konektor fan.',
    potentialIssues: 'Konektor kabel terjepit, sirip rusak, atau posisi sensor bergeser.',
    peRelevance: 'Memerlukan urutan kerja baku dan pengecekan visual sebelum cover ditutup.',
  },
  {
    id: 'fa-condenser',
    name: '4. Condenser & Sambungan Pipa',
    shortLabel: 'Piping',
    tone: 'amber',
    shapeAndLocation: 'Bagian belakang kabinet menuju ruang mesin.',
    function: 'Melengkapi sirkuit tertutup refrigeran sebelum tahap vakum & pengisian.',
    howItWorks: 'Sambungan pipa dirapikan, dikencangkan, lalu disambung (brazing) sesuai prosedur aman.',
    relationships: 'Menghubungkan keluaran kompresor menuju filter drier dan capillary tube.',
    potentialIssues: 'Brazing kurang rapat menyebabkan kebocoran refrigeran pada pengujian berikutnya.',
    peRelevance: 'Kualitas sambungan langsung menentukan First Pass Yield pada uji kebocoran.',
  },
  {
    id: 'fa-wiring',
    name: '5. Electrical & Wiring Harness',
    shortLabel: 'Wiring',
    tone: 'blue',
    shapeAndLocation: 'Jalur kabel terbungkus rapi dari ruang mesin belakang menuju kontrol, lampu, dan switch pintu.',
    function: 'Menyalurkan tenaga listrik dan sinyal kendali secara aman dan terorganisasi.',
    howItWorks: 'Konektor plug-in dikaitkan sesuai warna/kunci mekanis lalu dijepit klip kabel.',
    relationships: 'Menghubungkan kompresor, fan, thermostat/sensor, lampu, dan kabel power.',
    potentialIssues: 'Konektor longgar, kabel terkelupas terkena tepi logam, atau ground tidak terpasang.',
    peRelevance: 'Sangat menentukan kelulusan Electrical Safety Test (grounding & tahanan isolasi).',
  },
  {
    id: 'fa-door-acc',
    name: '6. Pintu & Aksesori Interior',
    shortLabel: 'Pintu & Rak',
    tone: 'green',
    shapeAndLocation: 'Bagian depan kabinet (pintu + engsel) serta rak/laci di dalam kompartemen.',
    function: 'Menutup ruang penyimpanan secara rapat dan menyiapkan unit agar fungsional bagi konsumen.',
    howItWorks: 'Engsel dikencangkan dengan celah sejajar lalu rak, crisper box, dan cover lampu dipasang.',
    relationships: 'Bertumpu pada rangka kabinet depan dan merapatkan gasket ke flensa logam.',
    potentialIssues: 'Pintu miring/tidak rata, rak tertukar tipe, atau gasket terlipat.',
    peRelevance: 'Stasiun akhir sebelum inspeksi kosmetik, uji performa, dan pengemasan.',
  },
];
