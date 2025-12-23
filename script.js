function A(){
    var name = prompt("Enter your first name:");
    var lastname = prompt("Enter your last name:");
    var fullname = name.concat(" ", lastname);
    alert("Your full name is: " + fullname);
}
function B(){
    var mobile = prompt("Enter your favorite mobile phone model:");
    alert("The length of the string is: " + mobile.length);
}
    function C() {
    var str = prompt("Enter a string:");
    var index = str.indexOf("n");

    alert("String = " + str + "\ng pl Index of 'n' = " + index);
    }
    function q4() {
    var str = "Hello World";
    document.write("Q4<br>String: " + str + "<br>Last index of 'l': " + str.lastIndexOf("l") + "<br><br>");
}

function q5() {
    var str = "Pakistani";
    document.write("Q5<br>String: " + str + "<br>Character at index 3: " + str.charAt(3) + "<br><br>");
}

function q6() {
    var a = "Pak";
    var b = "istan";
    document.write("Q6<br>Using concat(): " + a.concat(b) + "<br><br>");
}

function q7() {
    var city = "Hyderabad";
    document.write("Q7<br>City: " + city + "<br>After replacement: " + city.replace("Hyder","Islam") + "<br><br>");
}

function q8() {
    var message = "Ali and Sami are best friends. They play cricket and football together.";
    document.write("Q8<br>Message: " + message + "<br>After replacement: " + message.replace(/and/g,"&") + "<br><br>");
}

function q9() {
    var strNum = "472";
    document.write("Q9<br>Value: " + strNum + "<br>Type: " + typeof strNum + "<br>");
    var num = Number(strNum);
    document.write("Value: " + num + "<br>Type: " + typeof num + "<br><br>");
}

function q10() {
    var input = prompt("Enter text for uppercase:");
    document.write("Q10<br>User input: " + input + "<br>Upper case: " + input.toUpperCase() + "<br><br>");
}

function q11() {
    var input = prompt("Enter text for title case:");
    var words = input.toLowerCase().split(" ");
    for(var i=0;i<words.length;i++){
        words[i] = words[i][0].toUpperCase() + words[i].slice(1);
    }
    document.write("Q11<br>User input: " + input + "<br>Title case: " + words.join(" ") + "<br><br>");
}

function q12() {
    var num = 35.36;
    document.write("Q12<br>Number: " + num + "<br>After removing dot: " + num.toString().replace(".","") + "<br><br>");
}

function q13() {
    var username = prompt("Enter username:");
    if(username.includes("@") || username.includes(".") || username.includes(",") || username.includes("!")){
        alert("Invalid username! Please enter again.");
    } else {
        document.write("Q13<br>Username is valid: " + username + "<br><br>");
    }
}

function q14() {
    var items = ["cake","apple pie","cookie","chips","patties"];
    var search = prompt("Search item in bakery:").toLowerCase();
    var found = items.some(item => item.toLowerCase() === search);
    document.write("Q14<br>Search item: " + search + "<br>" + (found ? "Item Found" : "Item Not Found") + "<br><br>");
}

function q16() {
    var uni = "University of Karachi";
    var arr = uni.split("");
    document.write("Q16<br>University: " + uni + "<br>Array elements:<br>");
    for(var i=0;i<arr.length;i++){
        document.write(arr[i] + "<br>");
    }
    document.write("<br>");
}

function q18() {
    var text = "The quick brown fox jumps over the lazy dog";
    var count = (text.toLowerCase().match(/the/g) || []).length;
    document.write("Q18<br>Text: " + text + "<br>Occurrences of 'the': " + count + "<br><br>");
}

