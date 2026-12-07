## Issue: Subrow produk tidak tampil setelah panah diklik

### Expected behavior

Saat kategori 2 dibuka, 8 produk tampil di bawahnya.

### Actual behavior

Fetch berhasil (200, 8 item), tapi Check 3 tetap menunjukkan 0.

### Reproduction steps

1. Buka halaman admin.
2. Klik panah kategori 2.

### Suspected layer

Tabel (data yang diterima row model)

### Evidence

- Check 1 (store): 8 produk ✅
- Check 2 (tableData): 8 ✅
- Check 3 (table): 0 ❌
- Network: 200, isi sesuai

### Hypothesis

Tabel menerima `categories` sebagai `data`, bukan `tableData`.

### Change tested

`data: tableData` di useTable.

### Result

Check 3 menunjukkan 8 pada indeks kategori 2.

### Final solution

Row model v9 dihitung ulang hanya saat referensi `data` berubah. Tabel harus menerima data yang sudah berisi subRows.

### Regression checks

- [x] Alur utama berjalan.
- [x] Error case diuji.
- [ ] Fitur terkait tidak rusak.
