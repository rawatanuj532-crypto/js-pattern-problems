function pattern1() {
    for (let i = 0; i < 4; i++) {

        let row = "";

        for (let j = 0; j < 4; j++) {

            row += "* ";
        }

        console.log(row);
    }
}

function pattern2() {
    for (let i = 0; i < 5; i++) {

        let row = "";

        for (let j = 0; j <= i; j++) {

            row += "* ";

        }

        console.log(row);
    }
}

function pattern3(n) {
    for (let i = 1; i <= n; i++) {

        let row = "";

        for (let j = 1; j <= i; j++) {

            row += j;

        }

        console.log(row);
    }
}

function pattern4(n) {
    for (let i = 1; i <= n; i++) {

        let row = "";

        for (let j = 1; j <= i; j++) {

            row += i;

        }

        console.log(row);
    }
}

function pattern5(n) {

    for (let i = 0; i < n; i++) {
        let row = "";

        for (let j = 0; j < n - i; j++) {

            row += "* ";

        }
        console.log(row);
    }
}

function pattern6(n) {

    for (let i = 0; i <= n; i++) {
        let row = "";

        for (let j = 1; j <= n - i; j++) {

            row += j;

        }
        console.log(row);
    }
}

function pattern7(n) {
    for (let i = 0; i < n; i++) {
        let row = "";

        for (let j = 0; j < n - i - 1; j++) {

            row += " ";
        }
        for (let j = 0; j < 2 * i + 1; j++) {

            row += "*";
        }
        for (let j = 0; j < n - i - 1; j++) {

            row += " ";
        }
        console.log(row);
    }
}

function pattern8(n) {
    for (let i = 0; i < n; i++) {
        let row = "";

        for (let j = 0; j < i; j++) {

            row += " ";
        }
        for (let j = 0; j < 2 * n - (2 * i + 1); j++) {

            row += "*";

        }
        for (let j = 0; j < i; j++) {

            row += " ";
        }
        console.log(row);
    }
}

function pattern10(n) {
    for (i = 0; i <= 2 * n - 1; i++) {

        let row = "";

        let stars;

        if (i < n) {

            stars = i + 1;
        }
        else {

            stars = 2 * n - i - 1;
        }

        for (j = 0; j < stars; j++) {

            row += "*";
        }

        console.log(row);
    }
}

function pattern11(n) {

    for (i = 0; i < n; i++) {

        let row = "";
        let start = 1;
        if (i % 2 == 0) {
            start = 1;
        } else {
            start = 0;
        }
        for (j = 0; j <= i; j++) {

            row += start;
            start = 1 - start;
        }



        console.log(row);
    }

}

function pattern12(n) {


    let space = 2 * (n - 1);

    for (let i = 1; i <= n; i++) {


        let row = "";

        //number
        for (let j = 1; j <= i; j++) {

            row += j;
        }

        //space
        for (let j = 1; j <= space; j++) {


            row += " ";
        }

        //number
        for (let j = i; j >= 1; j--) {

            row += j;
        }

        console.log(row);
        space -= 2;
    }
}

function pattern13(n) {

    let num = 1;

    for (let i = 1; i <= n; i++) {
        let row = "";


        for (j = 1; j <= i; j++) {

            row += num + " ";
            num = num + 1;
        }

        console.log(row);

    }
}

function pattern14(n) {

    for (let i = 1; i <= n; i++) {
        let row = "";


        for (let j = 0; j < i; j++) {

            row += String.fromCharCode(65 + j) + " ";

        }

        console.log(row);

    }
}

function pattern15(n) {

    for (let i = 0; i < n; i++) {
        let row = "";
        let char = String.fromCharCode(65 + i);

        for (let j = 0; j <= i; j++) {

            row += char;

        }

        console.log(row);

    }
}

function pattern17(n) {
    for (let i = 0; i < n; i++) {
        let row = "";

        for (let j = 0; j < n - i - 1; j++) {

            row += " ";
        }
        for (let j = 0; j < 2 * i + 1; j++) {

            if (j <= i) {

                row += String.fromCharCode(65 + j);

            }
            else {

                row += String.fromCharCode(65 + ((2 * i) - j));

            }

        }
        for (let j = 0; j < n - i - 1; j++) {

            row += " ";
        }
        console.log(row);
    }
}

function pattern18(n) {

    for (let i = 0; i < n; i++) {

        let row = "";

        for (let j = 0; j <= i; j++) {


            let char = String.fromCharCode(69 - i + j);
            row += char;

        }
        console.log(row);

    }
}

function pattern19(n) {



    for (let i = 0; i < n; i++) {

        let row = "";
        //stars
        for (let j = 0; j < n - i; j++) {

            row += "*";
        }

        //space
        for (let j = 0; j < 2 * i; j++) {

            row += " ";
        }


        //stars
        for (let j = 0; j < n - i; j++) {

            row += "*";
        }

        console.log(row);
    }

    //2nd symmetry
    for (let i = 0; i < n; i++) {
        let row = "";
        let initial = 8;

        for (let j = 0; j <= i; j++) {

            row += "*";
        }

        //space
        for (let j = 0; j < 2 * (n - i - 1); j++) {

            row += " ";
        }


        //stars
        for (let j = 0; j <= i; j++) {

            row += "*";
        }

        console.log(row);
    }
}

function pattern20(n) {

    for (let i = 1; i <= 2 * n - 1; i++) {

        let row = "";
        let star;
        if (i <= n) {

            star = i;
        }
        else {

            star = 2 * n - i;
        }

        let intspace = 2 * (n - star);

        for (let j = 0; j < star; j++) {

            row += "*";
        }


        for (let j = 0; j < intspace; j++) {

            row += " ";
        }


        for (let j = 0; j < star; j++) {

            row += "*";
        }

        console.log(row);
    }
}

function pattern21(n) {

    for (let i = 0; i < n; i++) {

        let row = "";

        for (let j = 0; j < n ; j++) {

            if (i == 0 || i == n - 1 || j == 0 || j == n - 1) {

                row += "*";
            }
            else {
                row += " ";
            }
            
        }
        console.log(row);
    }
}
pattern21(5);


