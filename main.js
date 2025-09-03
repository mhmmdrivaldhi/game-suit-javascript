var question = true;

while (question) {
    var player = prompt("Masukkan pilihanmu: gajah, semut, orang");
    
    var computer = Math.random();
    
    if (computer < 0.34) {
        computer = "gajah";
    } else if (computer >= 0.34 && computer < 0.67) {
        computer = "orang";
    } else {
        computer = "semut";
    }
    
    var result = "";
    
    if (player == computer) {
        result = "Draw!";
    } else if (player == "gajah") {
        // if (computer == "orang") {
        //     result = "You Win!";
        // } else {
        //     result = "You Lose!";
        // }    
        result = (computer == "orang") ? "You Win!" : "You Lose!";
    } else if (player == "orang") {
        result = (computer == "gajah") ? "You Lose!" : "You Win!";
    } else if (player == "semut") {
        result = (computer == "gajah") ? "You Win!" : "You Lose!"
    } else {
        result = "Masukkan pilihan yang benar!";
    }
    
    alert("Kamu memilih: " + player + " dan komputer memilih: " + computer + "\nMaka hasilnya: " + result);

    question = confirm("Mau main lagi?");
}

alert("Terima kasih sudah bermain!");