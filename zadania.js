//zadanie1
setTimeout(() => {
    console.log("Hello World");
}, 3000);

//zadanie2
function randomTask() {
    return new Promise((resolve, reject) => {
        const success = Math.random() < 0.5;

        if(success) {
            resolve("Sukces");
        }else {
            reject(new Error("Niepowodzenie"));
        }
    });
}


randomTask()
.then(result => console.log("Then:", result))
.catch(err => console("Catch:", err.message));

(async () => {
    try {
        const result = await randomTask();
        console.log("Await:", result);
    } catch (err) {
        console.log("Await error", err.message);
    }
})();

//zadanie3

function checkNumber(num, callback) {
    if(typeof num !== "number") {
        callback("Błąd: podaj liczbe");
        return;
    }

    if(num % 2===0) {
        callback(`Liczba ${num} jest parzysta`);
    }else {
        callback(`Liczba ${num} jest nieparzysta`);
    }
}


checkNumber(3, (result) => {
    console.log(result);
});

checkNumber(4, (result) => {
    console.log(result);
});

//zadanie4

function randomTask() {
    return new Promise((resolve, reject) => {
        const success =Math.random() < 0.5;

        if(success) {
            resolve("Sukces");
        }else {
            reject("Błąd");
        }
    });
}

randomTask()
.then((result) => console.log(result))
.catch((error) => console.log(error));
