function maskEmail(email) {
    const atIndex = email.indexOf("@");
    const userName = email.slice(0, atIndex);
    const domain = email.slice(atIndex);
    const maskedUserName = userName[0]
        + "*".repeat(userName.length-2)
        + userName[userName.length-1];
    return maskedUserName + domain;
}

console.log(maskEmail("apple.pie@example.com"));
console.log(maskEmail("freecodecamp@example.com"));
console.log(maskEmail("info@test.dev"));
console.log(maskEmail("user@domain.org"));


// Using .replace, not just .repeat, .indexOf, and .slice
/*

function maskEmail(email) {
    const atIndex = email.indexOf("@");
    const userName = email.slice(0, atIndex);
    const domain = email.slice(atIndex);
    const sandwichedUserName = userName.slice(1, -1);
    const maskedUserName = userName[0]
        + sandwichedUserName.replace(/./g, "*")
        + userName[userName.length-1];
    return maskedUserName + domain;
 }

 */
