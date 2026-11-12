function setupSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // Sheet Users
  var sheetUsers = ss.getSheetByName("Users");
  if (!sheetUsers) {
    sheetUsers = ss.insertSheet("Users");
    sheetUsers.appendRow(["Timestamp", "Nama Lengkap", "Asal Sekolah", "Kecamatan", "Kabupaten"]);
    sheetUsers.getRange("A1:E1").setFontWeight("bold").setBackground("#d9ead3");
  }

  // Sheet Clicks
  var sheetClicks = ss.getSheetByName("Clicks");
  if (!sheetClicks) {
    sheetClicks = ss.insertSheet("Clicks");
    sheetClicks.appendRow(["Timestamp", "Nama Lengkap", "Asal Sekolah", "Aksi", "Detail Aksi"]);
    sheetClicks.getRange("A1:E1").setFontWeight("bold").setBackground("#c9daf8");
  }
}

// Menangani request POST dari aplikasi
function doPost(e) {
  // Pastikan sheet sudah dibuat
  setupSheets();
  
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  try {
    var data = JSON.parse(e.postData.contents);
    var timestamp = new Date();
    
    if (data.tipe === "registrasi") {
      var sheetUsers = ss.getSheetByName("Users");
      sheetUsers.appendRow([
        timestamp, 
        data.namaLengkap, 
        data.asalSekolah, 
        data.kecamatan, 
        data.kabupaten
      ]);
      return ContentService.createTextOutput(JSON.stringify({"status": "success", "message": "User registered"})).setMimeType(ContentService.MimeType.JSON);
    } 
    else if (data.tipe === "klik") {
      var sheetClicks = ss.getSheetByName("Clicks");
      sheetClicks.appendRow([
        timestamp,
        data.namaLengkap,
        data.asalSekolah,
        data.aksi, // Contoh: "Pilih Kategori" atau "Buka Aplikasi"
        data.detail // Contoh: "Bahasa" atau "Mengenal Huruf Vokal"
      ]);
      return ContentService.createTextOutput(JSON.stringify({"status": "success", "message": "Click tracked"})).setMimeType(ContentService.MimeType.JSON);
    }
    
    return ContentService.createTextOutput(JSON.stringify({"status": "error", "message": "Unknown type"})).setMimeType(ContentService.MimeType.JSON);
    
  } catch(err) {
    return ContentService.createTextOutput(JSON.stringify({"status": "error", "message": err.toString()})).setMimeType(ContentService.MimeType.JSON);
  }
}

// Menangani request GET untuk halaman Statistik
function doGet(e) {
  setupSheets();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  var stats = {
    totalUsers: 0,
    kategoriCount: {},
    aplikasiCount: {},
    kecamatanCount: {},
    kabupatenCount: {}
  };
  
  // Ambil data dari sheet Users
  var sheetUsers = ss.getSheetByName("Users");
  if (sheetUsers.getLastRow() > 1) {
    var userData = sheetUsers.getRange(2, 1, sheetUsers.getLastRow()-1, 5).getValues();
    stats.totalUsers = userData.length;
    
    for (var j = 0; j < userData.length; j++) {
      // Pastikan data berupa string dan formatnya seragam (uppercase/lowercase)
      var kec = userData[j][3] ? String(userData[j][3]).trim().toUpperCase() : "";
      var kab = userData[j][4] ? String(userData[j][4]).trim().toUpperCase() : "";
      
      if (kec !== "") stats.kecamatanCount[kec] = (stats.kecamatanCount[kec] || 0) + 1;
      if (kab !== "") stats.kabupatenCount[kab] = (stats.kabupatenCount[kab] || 0) + 1;
    }
  }

  // Ambil data dari sheet Clicks
  var sheetClicks = ss.getSheetByName("Clicks");
  var clickData = [];
  if (sheetClicks.getLastRow() > 1) {
    clickData = sheetClicks.getRange(2, 1, sheetClicks.getLastRow()-1, 5).getValues();
  }
  
  // Hitung jumlah klik berdasarkan aksi
  for (var i = 0; i < clickData.length; i++) {
    var aksi = clickData[i][3];
    var detail = clickData[i][4];
    
    if (aksi === "Buka Kategori") {
      stats.kategoriCount[detail] = (stats.kategoriCount[detail] || 0) + 1;
    } else if (aksi === "Buka Aplikasi") {
      stats.aplikasiCount[detail] = (stats.aplikasiCount[detail] || 0) + 1;
    }
  }
  
  return ContentService.createTextOutput(JSON.stringify(stats)).setMimeType(ContentService.MimeType.JSON);
}
