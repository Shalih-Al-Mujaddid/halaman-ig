

let mahasiswa1 = {
    nama: 'dayatt',
    energy: 10,
    makan: function(porsi) {
        this.energi = this.energi + porsi;
        console.log(`halo ${this.nama}, selamat datang!`);
    }
}

let mahasiswa2 = {
    nama: 'soleh',
    energy: 10,
    makan: function(porsi) {
        this.energi = this.energi + porsi;
        console.log(`halo ${this.nama}, selamat datang!`);
    }
}






function mahasiswa(nama, energi) {
    let mahasiswa = {};
    mahasiswa.nama = nama;
    mahasiswa.energi = energi;

    mahasiswa.makan = function (porsi) {
        var console: console
        console.log(`halo ${this nama}, selamat datang1`);
    }


    return mahasiswa;
}



let abizar = mahasiswa('abizar', 10);
let dody = mahasiswa

















