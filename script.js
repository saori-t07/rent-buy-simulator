script.js

function calculate(){

    let rent = Number(document.getElementById("rent").value);

    let price = Number(document.getElementById("price").value);

    let down = Number(document.getElementById("down").value);

    let interest = Number(document.getElementById("interest").value)/100;

    let loanYears = Number(document.getElementById("loanYears").value);

    let management = Number(document.getElementById("management").value);

    let tax = Number(document.getElementById("tax").value);

    let livingYears = Number(document.getElementById("livingYears").value);


    let rentTotal = rent * 12 * livingYears;


    let loan = price - down;

    let monthlyRate = interest/12;

    let months = loanYears*12;

    let monthlyPayment;

    if(monthlyRate===0){

        monthlyPayment=loan/months;

    }else{

        monthlyPayment=
        loan*monthlyRate*Math.pow(1+monthlyRate,months)/
        (Math.pow(1+monthlyRate,months)-1);

    }

    let payMonths=Math.min(livingYears*12,months);

    let loanPaid=monthlyPayment*payMonths;

    let managementTotal=management*12*livingYears;

    let taxTotal=tax*livingYears;

    let buyTotal=
        down+
        loanPaid+
        managementTotal+
        taxTotal;

    document.getElementById("rentResult").innerHTML=
        "賃貸総額：" +
        rentTotal.toLocaleString() +
        " 円";

    document.getElementById("buyResult").innerHTML=
        "購入総額：" +
        Math.round(buyTotal).toLocaleString() +
        " 円";

    let diff=Math.abs(rentTotal-buyTotal);

    if(rentTotal<buyTotal){

        document.getElementById("message").innerHTML=
        "🏠 賃貸の方が " +
        Math.round(diff).toLocaleString() +
        " 円安いです。";

    }

    else if(buyTotal<rentTotal){

        document.getElementById("message").innerHTML=
        "🏡 購入の方が " +
        Math.round(diff).toLocaleString() +
        " 円安いです。";

    }

    else{

        document.getElementById("message").innerHTML=
        "どちらも同じ金額です。";

    }

}