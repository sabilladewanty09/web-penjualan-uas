let keranjang = [];
let total = 0;

function pesan(nama, harga) {
  keranjang.push({ nama, harga });
  total += harga;
  tampilkanKeranjang();
}

function tampilkanKeranjang() {
  let list = document.getElementById("keranjang");
  list.innerHTML = "";

  keranjang.forEach((item) => {
    let li = document.createElement("li");
    li.innerText = item.nama + " - Rp" + item.harga;
    list.appendChild(li);
  });

  document.getElementById("total").innerText = total;
}

function bayar() {
  if (keranjang.length === 0) {
    alert("Keranjang masih kosong!");
  } else {
    alert("Terima kasih! Total pembayaran: Rp" + total);
    keranjang = [];
    total = 0;
    tampilkanKeranjang();
  }
}
