let qrCanvases = [];

async function generateQR() {

  qrCanvases = [];

  const container = document.getElementById("qrContainer");
  container.innerHTML = "";

  const count = document.getElementById("count").value;

  for(let i = 1; i <= count; i++) {

    // Unique hidden text
    let uniqueText = "QR-" + Date.now() + "-" + i;

    // Create canvas
    const canvas = document.createElement("canvas");

    // Generate QR
    await QRCode.toCanvas(canvas, uniqueText, {
      width: 150
    });

    container.appendChild(canvas);

    qrCanvases.push(canvas);
  }
}

async function downloadPDF() {

  const { jsPDF } = window.jspdf;

  const pdf = new jsPDF();

  let x = 10;
  let y = 10;

  const qrSize = 40;

  qrCanvases.forEach((canvas, index) => {

    const imgData = canvas.toDataURL("image/png");

    pdf.addImage(imgData, 'PNG', x, y, qrSize, qrSize);

    x += 50;

    // Next Row
    if(x > 150) {
      x = 10;
      y += 50;
    }

    // New Page
    if(y > 250) {
      pdf.addPage();
      x = 10;
      y = 10;
    }
  });

  pdf.save("Bulk_QR_Codes.pdf");
}